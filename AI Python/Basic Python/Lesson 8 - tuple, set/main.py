# 1
student = (
    "Stas",
    17,
    "Python"
)

name, age, language = student

print(name)
print(age)
print(language)

# 2
words = ["python", "code", "list", "python", "set", "code", "tuple"]
unique_words = set(words)
length = len(unique_words)
print(length)
print("tuple" in unique_words)
unique_words.add("loop")
unique_words.remove("list")
print(unique_words)