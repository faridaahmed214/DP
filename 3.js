class Pizza {
  #size;
  #crust;
  #sauce;
  #cheese;
  #toppings;

  constructor({ size, crust, sauce, cheese, toppings }) {
    this.#size = size;
    this.#crust = crust;
    this.#sauce = sauce;
    this.#cheese = cheese;
    this.#toppings = toppings;
  }

  toString() {
    return `Pizza {
  size     : ${this.#size}
  crust    : ${this.#crust}
  sauce    : ${this.#sauce}
  cheese   : ${this.#cheese}
  toppings : [${this.#toppings.join(", ")}]
}`;
  }

  static get Builder() {
    return class {
      #size = "Medium";
      #crust = "Thin";
      #sauce = "Tomato";
      #cheese = "Mozzarella";
      #toppings = [];

      size(val) {
        this.#size = val;
        return this;
      }
      crust(val) {
        this.#crust = val;
        return this;
      }
      sauce(val) {
        this.#sauce = val;
        return this;
      }
      cheese(val) {
        this.#cheese = val;
        return this;
      }
      addTopping(val) {
        this.#toppings.push(val);
        return this;
      }

      build() {
        return new Pizza({
          size: this.#size,
          crust: this.#crust,
          sauce: this.#sauce,
          cheese: this.#cheese,
          toppings: [...this.#toppings],
        });
      }
    };
  }
}

const myPizza = new Pizza.Builder()
  .size("Large")
  .crust("Thick")
  .sauce("BBQ")
  .cheese("Cheddar")
  .addTopping("Chicken")
  .addTopping("Onions")
  .addTopping("Peppers")
  .build();

console.log(myPizza.toString());
