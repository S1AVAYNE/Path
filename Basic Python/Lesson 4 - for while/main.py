# 1
for i in range(3, 10, 3):
    print(i)
# 2
n = int(input('Number: '))
sum = 0
for i in range(1, n + 1):
    sum += i
print(sum)
# 3
n = int(input('Number: '))
sum = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        sum += i
print(sum)
# 4 
number = 1
sum = 0
while number > 0:
    number = int(input("Number: "))
    sum += number
print(sum)
# 5
sum = 0
for i in range(10):
    n = int(input('Number: '))
    if n < 0: 
        break
    sum += n
print(sum)
# 6
for i in range (31):
    if i % 3 == 0:
        continue
    print(i)