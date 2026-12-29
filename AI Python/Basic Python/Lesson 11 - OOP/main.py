# 1
class GameCharacter:
    def __init__(self, name, damage, health):
        self.name = name
        self.damage = damage
        self.health = health

    def attack(self):
        print(f"{self.name} deals {self.damage} damage")

    def take_damage(self, amount):
        self.health -= amount
        if self.health < 0:
            self.health = 0
        
        print(f"{self.name} receive {amount} damage. Remain health: {self.health}")
        


character = GameCharacter("Stas", 100, 200)

character.attack()

character.take_damage(50)
character.take_damage(40)
character.take_damage(30)
character.take_damage(100)

print(character.health)

# 2 
class Cart:
    def __init__(self, owner):
        self.owner = owner
        self.items = []

    def add_item(self, name, price):
        self.items.append({
            "name": name,
            "price": price
        })

    def get_total(self):
        total = 0
        for item in self.items:
            total += item["price"]
        return total

    def show_items(self):
        if len(self.items) == 0:
            print("Cart is empty")
            return
        for item in self.items:
            print(f"{item['name']} - {item['price']}")


cart = Cart("Alex")

cart.show_items()

cart.add_item("Phone", 50000)
cart.add_item("Mouse", 1500)

cart.show_items()

print("Total:", cart.get_total())