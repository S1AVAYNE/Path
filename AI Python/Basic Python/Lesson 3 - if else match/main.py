# 1
is_sunny = False
is_weekend = False

if is_sunny and is_weekend:
    print('Perfect day to go out')
elif is_sunny and not is_weekend:
    print('Good weather, but need to work')
elif not is_sunny and is_weekend:
    print('Stay at home')
else: 
    print('Work day, bad weather')