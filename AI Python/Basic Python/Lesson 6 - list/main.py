# 1
numbers = [12, 5, 8, 99, 3, 8]
print(numbers[0])
print(numbers[-1])
print('8' in numbers)
print(sum(numbers))
print(max(numbers))
print(min(numbers))

# 2 
gods = ["Zeus", "Apollo", "Ares"]
gods.append("Hermes")
gods.insert(1, "Hades")
gods.remove("Apollo")
deleted = gods.pop(-1)
print(gods)
print(deleted)

# 3
numbers = [4, 7, 10, 15, 18, 21, 24]
for number in numbers:
    print(number)

for number in numbers:
    if number % 2 == 0:
        print(number)
    else: 
        continue

for index, element in enumerate(numbers): 
    print(index, element)

i = 0

for number in numbers:
    if number > 0:
        i += 1
    else: 
        continue

print(i)

# 4
text = input("Write some text: ")
text_list_1 = text.split()
text_list_2 = "-".join(text_list_1)

print(text_list_1)
print(text_list_2)

# 5
numbers = [i ** 2 for i in range(1, 11) if i % 3 != 0]
print(numbers)