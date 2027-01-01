user = {
    'name': "Stas",
    "age": 17
}

try:
    print(user['email'])
except Exception:
    raise ValueError('Email does not exist in user')