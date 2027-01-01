# 1
def print_ticket(name, film):
    print(f"Ticket for {name} on {film}")

print_ticket("Stas", "Cobra")
print_ticket("David", "Coffee")
print_ticket("Vlad", "Mind")

# 2
def get_square(num):
    return num ** 2

result = get_square(2)
print(result + 10)

# 3
def check_age(age):
    if age < 12:
        return "Baby"
    elif age > 12 and age < 17:
        return "Adult"
    elif age > 18:
        return "Mature"

print(check_age(15))

# 4
def get_average(*args):
    sum = 0
    counter = 0
    for number in args:
        sum += number
        counter += 1
    return sum / counter

print(get_average(1, 2, 3, 4))