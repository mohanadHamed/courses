# Makes customers.csv of Big Data Lab 7 from the file of Labs 4-6 (the sample,
# 1 row in every 25, of Online Retail II, UCI, CC BY 4.0). Run it in this folder:
#   Rscript make_customers.R
#
# One row for each customer who bought before 1 September 2010:
#   Customer.ID
#   Orders    how many orders, December 2009 to August 2010
#   Revenue   the money of these orders (£)
#   Days      the days from the last order to 1 September 2010
#   BuyAgain  "yes" if the customer bought again from 1 September to 9 December 2010
# The rows are mixed once, so that head() and tail() give two fair groups (training
# and test) and every student gets the same answers. SEED is the first one whose tree
# asks about Orders AND Days with an accuracy near the average: over 300 mixes the
# accuracy is 0.66 on average, and about 1 tree in 10 has this shape.
library(rpart)
sales <- read.csv("../../week-04/files/online_retail_2010.csv")
clean <- subset(sales, !is.na(Customer.ID) & Quantity > 0 & Price > 0)
clean$Revenue <- clean$Quantity * clean$Price
clean$Date <- substr(clean$InvoiceDate, 1, 10)
early <- subset(clean, Date < "2010-09-01")
late <- subset(clean, Date >= "2010-09-01")
by <- function(x, f) as.vector(tapply(x, early$Customer.ID, f))
id <- sort(unique(early$Customer.ID))
customers <- data.frame(
  Customer.ID = id,
  Orders = by(early$Invoice, function(x) length(unique(x))),
  Revenue = round(by(early$Revenue, sum), 2),
  Days = as.integer(as.Date("2010-09-01") - as.Date(by(early$Date, max))),
  BuyAgain = ifelse(id %in% late$Customer.ID, "yes", "no"))
mix <- function(seed) { set.seed(seed); customers[sample(nrow(customers)), ] }
fit <- function(d) rpart(BuyAgain ~ Orders + Days + Revenue, data = head(d, 2000))
accuracy <- function(d) mean(predict(fit(d), tail(d, 623), type = "class") == tail(d, 623)$BuyAgain)
shape <- function(d) paste(fit(d)$frame$var, collapse = " ")
SEED <- 0
repeat {
  SEED <- SEED + 1
  d <- mix(SEED)
  if (shape(d) == "Orders Orders <leaf> Days <leaf> <leaf> <leaf>" && abs(accuracy(d) - 0.66) < 0.01) break
}
cat("seed", SEED, "rows", nrow(d), "accuracy", accuracy(d), "\n")
write.csv(d, "customers.csv", row.names = FALSE, quote = FALSE)
