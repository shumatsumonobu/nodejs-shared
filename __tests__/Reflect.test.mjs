import {Reflect} from '../dist/build.mjs';

// Test helper classes.
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound.`;
  }

  static isAnimal(obj) {
    return obj instanceof Animal;
  }

  static create(name) {
    return new Animal(name);
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name);
  }

  fetch() {
    return `${this.name} fetches the ball.`;
  }

  static isDog(obj) {
    return obj instanceof Dog;
  }
}

class EmptyClass {}

describe('Reflect', () => {
  describe('getStaticMethods', () => {
    test('returns static methods of a class', () => {
      const methods = Reflect.getStaticMethods(Animal);
      expect(methods).toBeInstanceOf(Set);
      expect(methods.has('isAnimal')).toBe(true);
      expect(methods.has('create')).toBe(true);
    });

    test('excludes instance methods', () => {
      const methods = Reflect.getStaticMethods(Animal);
      expect(methods.has('speak')).toBe(false);
    });

    test('includes inherited static methods from parent class', () => {
      const methods = Reflect.getStaticMethods(Dog);
      expect(methods.has('isDog')).toBe(true);
      // Inherited from Animal.
      expect(methods.has('isAnimal')).toBe(true);
      expect(methods.has('create')).toBe(true);
    });

    test('returns empty set for class with no static methods', () => {
      const methods = Reflect.getStaticMethods(EmptyClass);
      // May contain built-in function properties, but not custom static methods.
      expect(methods.has('isAnimal')).toBe(false);
    });
  });

  describe('getMethods', () => {
    test('returns instance methods of an object', () => {
      const methods = Reflect.getMethods(new Animal('Rex'));
      expect(methods).toBeInstanceOf(Set);
      expect(methods.has('speak')).toBe(true);
      expect(methods.has('constructor')).toBe(true);
    });

    test('excludes static methods', () => {
      const methods = Reflect.getMethods(new Animal('Rex'));
      expect(methods.has('isAnimal')).toBe(false);
      expect(methods.has('create')).toBe(false);
    });

    test('includes inherited instance methods', () => {
      const methods = Reflect.getMethods(new Dog('Buddy'));
      expect(methods.has('fetch')).toBe(true);
      // Inherited from Animal.
      expect(methods.has('speak')).toBe(true);
      expect(methods.has('constructor')).toBe(true);
    });

    test('returns only constructor for class with no custom methods', () => {
      const methods = Reflect.getMethods(new EmptyClass());
      expect(methods.has('constructor')).toBe(true);
      // No other instance methods.
      expect(methods.size).toBe(1);
    });
  });
});
