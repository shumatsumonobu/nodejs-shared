/**
 * Utility class for retrieving reflective information about classes and their instances,
 * such as enumerating static methods or instance methods.
 * @hideconstructor
 */
export default class {
  /**
   * Returns the names of all static methods defined on a class and its prototype chain.
   * @example
   * import {Reflect} from 'nodejs-shared';
   *
   * class Animal {
   *   name;
   *
   *   constructor(name) {
   *     this.name = name;
   *   }
   *
   *   speak() {
   *     return `${this.name} makes a sound.`;
   *   }
   *
   *   static isAnimal(obj) {
   *     return obj instanceof Animal;
   *   }
   *
   *   static create(name) {
   *     return new Animal(name);
   *   }
   * }
   *
   * Reflect.getStaticMethods(Animal); // Set {'isAnimal', 'create'}
   * @param {any} clazz The class (constructor function) to inspect.
   * @return {Set<string>} A set of static method names.
   */
  public static getStaticMethods(clazz: any): Set<string> {
    const methods = new Set<string>();
    for (let obj = clazz; obj !== null && typeof Object.getPrototypeOf(obj) === 'function'; obj = Object.getPrototypeOf(obj)) {
      const names = Object.getOwnPropertyNames(obj).filter(prop => {
        try {
          return typeof obj[prop] === 'function';
        } catch {}
        return false;
      });
      names.forEach(methodName => methods.add(methodName));
    }
    return methods;
  }

  /**
   * Returns the names of all instance methods defined on an object's prototype chain.
   * Includes the `constructor` method.
   * @example
   * import {Reflect} from 'nodejs-shared';
   *
   * class Animal {
   *   name;
   *
   *   constructor(name) {
   *     this.name = name;
   *   }
   *
   *   speak() {
   *     return `${this.name} makes a sound.`;
   *   }
   *
   *   static isAnimal(obj) {
   *     return obj instanceof Animal;
   *   }
   * }
   *
   * Reflect.getMethods(new Animal('Dog')); // Set {'constructor', 'speak'}
   * @param {any} instance The class instance to inspect.
   * @return {Set<string>} A set of instance method names.
   */
  public static getMethods(instance: any): Set<string> {
    const methods = new Set<string>();
    for (let obj = Object.getPrototypeOf(instance); obj !== null && Object.getPrototypeOf(obj) !== null; obj = Object.getPrototypeOf(obj)) {
      const names = Object.getOwnPropertyNames(obj);
      names.forEach(methodName => methods.add(methodName));
    }
    return methods;
  }
}
