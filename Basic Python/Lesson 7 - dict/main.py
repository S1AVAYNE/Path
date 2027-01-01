user = {
    "name": "Stas",
    "surname": "Mihulcea",
    "city": "Chisinau"
}


print(user["name"])
print(user.get("surname"))

user["city"] = "Bucuresti"
user["learning_python"] = True

user.pop("city")

for key, values in user.items():
    print(f"{key}: {values}")