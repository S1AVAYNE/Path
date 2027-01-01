# 1
message = input("Write some message: ")
message = message.strip()
if not message:
    print("EMPTY")
elif "spam" in message or "SPAM" in message:
    print("BLOCKED")

# 2
s = input("Write some message: ")
i = int(input("Write one number: "))
if i < len(s):
    print(s[i])
    if s[i] == "a" or s[i] == "A": 
        print("True")
    else:
        print("False")
else:
    print("IndexError")

# 3
full_name = input("Write your Full Name: ")
full_name = full_name.strip().capitalize()
print(f'{full_name[0]}.{full_name[-1]}')