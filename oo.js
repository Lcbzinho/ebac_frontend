// Exercício de OO em JavaScript: abstração, herança e instâncias

class Shape {
  constructor(name) {
    if (new.target === Shape) {
      throw new Error('Shape é uma classe abstrata e não pode ser instanciada diretamente.');
    }
    this.name = name;
  }
  area() {
    throw new Error('Método abstrato area() deve ser implementado pelas subclasses.');
  }
  describe() {
    return `${this.name} → área = ${this.area().toFixed(2)}`;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super('Retângulo');
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('Círculo');
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius * this.radius;
  }
}

// Três instâncias de objetos
const formas = [
  new Rectangle(3, 4),
  new Circle(2),
  new Rectangle(10, 2),
];

// Exibir resultado na página e no console
(function renderDemo() {
  console.log('Demonstração OO:');
  const section = document.createElement('section');
  section.id = 'oo-demo';
  const title = document.createElement('h2');
  title.textContent = 'Demonstração OO';
  const list = document.createElement('ul');

  formas.forEach((f) => {
    const item = document.createElement('li');
    const text = f.describe();
    item.textContent = text;
    list.appendChild(item);
    console.log(text);
  });

  section.appendChild(title);
  section.appendChild(list);
  document.body.appendChild(section);
})();
