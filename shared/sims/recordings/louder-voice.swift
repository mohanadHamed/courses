// Make the voice of a course video loud enough, the same for every word:
//
//   swift louder-voice.swift <in audio> <out.wav> [+6 | -19]
//
// The teacher's recordings are quiet (speech about -36 dBFS); the teacher
// asked for the voice about twice as loud (2026-12-18). The whole voice gets
// one gain: "+6" is a gain in dB (+6 dB = twice the amplitude, the default),
// "-19" a level in dBFS for the average of the speech (10 ms steps above
// -55 dBFS). A look-ahead peak limiter keeps every sample under -1 dBFS, so
// the loudest syllables are never clipped. Nothing is cut or moved: the
// output has exactly the samples of the input, only louder.
import AVFoundation

let args = CommandLine.arguments
guard args.count >= 3 else { print("usage: louder-voice <in> <out.wav> [+gain dB | -level dBFS]"); exit(2) }
let how = args.count > 3 ? args[3] : "+6"
let fixedGain = how.hasPrefix("+") ? Double(how.dropFirst())! : nil
let ceiling: Float = 0.891   // -1 dBFS

let inFile = try AVAudioFile(forReading: URL(fileURLWithPath: args[1]))
let fmt = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: inFile.fileFormat.sampleRate, channels: 1, interleaved: false)!
let n = AVAudioFrameCount(inFile.length)
let buf = AVAudioPCMBuffer(pcmFormat: fmt, frameCapacity: n)!
// Read through a converter: any channel count or format in, one float channel out.
let conv = AVAudioConverter(from: inFile.processingFormat, to: fmt)!
let src = AVAudioPCMBuffer(pcmFormat: inFile.processingFormat, frameCapacity: n)!
try inFile.read(into: src)
var fed = false
var err: NSError?
conv.convert(to: buf, error: &err) { _, status in
  if fed { status.pointee = .endOfStream; return nil }
  fed = true; status.pointee = .haveData; return src
}
if let err = err { print("louder-voice: \(err)"); exit(1) }
let count = Int(buf.frameLength)
let x = buf.floatChannelData![0]
let rate = Int(fmt.sampleRate)

// The level of the speech: the mean power of the 10 ms steps above -55 dBFS.
let win = rate / 100
var power = 0.0, steps = 0
var i = 0
while i + win <= count {
  var s = 0.0
  for j in i..<(i + win) { s += Double(x[j]) * Double(x[j]) }
  let p = s / Double(win)
  if 10 * log10(p + 1e-12) > -55 { power += p; steps += 1 }
  i += win
}
let level = 10 * log10(power / Double(max(steps, 1)) + 1e-12)
let gainDb = fixedGain ?? (Double(how)! - level)
let g = Float(pow(10, gainDb / 20))

// Look-ahead limiter: the gain each sample may have (never over the ceiling),
// the smallest of it within 5 ms on each side, smoothed over 5 ms (so it is
// always low enough), and a release of 80 ms back up.
let L = rate / 200
var need = [Float](repeating: 1, count: count)
for k in 0..<count { let a = abs(x[k]) * g; if a > ceiling { need[k] = ceiling / a } }
var low = [Float](repeating: 1, count: count)
// Sliding minimum over [k - L, k + L] (a monotonic queue).
var q: [Int] = [], head = 0
var next = 0
for k in 0..<count {
  while next < count && next <= k + L {
    while q.count > head && need[q.last!] >= need[next] { q.removeLast() }
    q.append(next); next += 1
  }
  while q[head] < k - L { head += 1 }
  low[k] = need[q[head]]
}
var smooth = [Float](repeating: 1, count: count)
let half = L / 2
// The window of sample 0 is [-half, half]: the samples before the start count as 1.
var sum = Float(half)
for k in 0...half { sum += k < count ? low[k] : 1 }
for k in 0..<count {
  let a = k - half, b = k + half
  smooth[k] = sum / Float(b - a + 1)
  if b + 1 < count { sum += low[b + 1] } else { sum += 1 }
  if a >= 0 { sum -= low[a] } else { sum -= 1 }
}
let rel = Float(1 - exp(-1.0 / (0.08 * Double(rate))))
var e: Float = 1, limited = 0
for k in 0..<count {
  e = min(smooth[k], e + (1 - e) * rel)
  e = min(e, need[k])
  if e < 1 { limited += 1 }
  x[k] = x[k] * g * e
}

let outFmt: [String: Any] = [AVFormatIDKey: kAudioFormatLinearPCM, AVSampleRateKey: fmt.sampleRate, AVNumberOfChannelsKey: 1,
                             AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false]
let out = URL(fileURLWithPath: args[2])
try? FileManager.default.removeItem(at: out)
let outFile = try AVAudioFile(forWriting: out, settings: outFmt, commonFormat: .pcmFormatFloat32, interleaved: false)
try outFile.write(from: buf)
outFile.close()   // writes the header's length; a script's globals are never released
print(String(format: "louder-voice: speech %.1f dBFS -> %.1f dBFS (gain %+.1f dB); limiter on %.2f%% of the samples",
             level, level + gainDb, gainDb, 100 * Double(limited) / Double(max(count, 1))))
