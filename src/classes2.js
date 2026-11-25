class Transport {
  constructor(type) {
    this.type = type;
  }
}
class Plain extends Transport {
  constructor(type, speed) {
    super(type);
    this.speed = speed;
  }
}
// const an = new Plain("plain", 300);
// console.log(an);

class Ship extends Transport {}
class Train extends Transport {}
class Vechile extends Transport {
  constructor(type) {
    super(type);
  }
  drive() {}
}

class Car extends Vechile {
  #price;
  constructor(type, brand, model, price, engineVolume) {
    super(type);
    this.type = type;
    this.brand = brand;
    this.model = model;
    this.#price = price;
    this.engineVolume = engineVolume;
    this._tankVolume = 50;
  }
  get price() {
    return this.#price;
  }
  set price(price) {
    if (price > 0) {
      this.#price = price * (1 - 0.1);
    }
  }
  fillFuel(valume) {
    this._tankVolume += valume;
    return this._tankVolume >= 50
      ? `My ${this.brand} has ${this._tankVolume} liter of fuel`
      : `Tank is full`;
  }
}

const honda = new Car("sedan", "Honda", "CRV", 30000, 2.5);
console.log(honda.price);
honda.price = 50000;
console.log(honda.price);
