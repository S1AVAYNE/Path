# 1
work = 'ha'
print(work * 7)
# 2
a = 17
b = 4
print(a / b)
print(a // b)
print(a % b)
print(a ** b)
# 3
x = '2026'
y = '17.77'
x = int(x)
print(x, type(x))
x = float(x)
print(x, type(x))
y = float(y)
print(y, type(y))
# 4
total = 100
bonus = '50'
print('Total: ' + str(total + int(bonus)))
# 5 
price = '12a'
# print(int(price))  error because it contains a letter 'a'
# 6
print(bool(0)) # False
print(bool(1)) # True
print(bool(0.0)) # False
print(bool("")) # False
print(bool("0")) # True
print(bool(None)) # False