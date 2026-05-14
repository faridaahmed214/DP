class InstanceCounter {
  static #instance = null;  
  #count = 0;
 
  constructor() {
    if (InstanceCounter.#instance) {
      return InstanceCounter.#instance;  
    }
    InstanceCounter.#instance = this;
  }
 
  static getInstance() {
    if (!InstanceCounter.#instance) {
      new InstanceCounter();
    }
    return InstanceCounter.#instance;
  }
 
  increment() { this.#count++; }
  decrement() { this.#count--; }
  getCount()  { return this.#count; }
}
 
console.log("══ Task 1 — Singleton Counter ══");
 
const counter = InstanceCounter.getInstance();
counter.increment();
counter.increment();
counter.increment();
console.log("Active instances:", counter.getCount());
 
const sameCounter = InstanceCounter.getInstance();
sameCounter.decrement();
console.log("After decrement :", counter.getCount());         
console.log("Same instance?", counter === sameCounter);   
 