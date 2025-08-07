## 5. análisis de finales teórico

##### Responder lo siguiente:

##### ¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con prototype y usar class?

- ### Funciones Constructoras **mas** Prototype
  Son una forma tradicional (pre-ES6) de crear objetos y establecer herencia mediante el uso del objeto prototype.

```js
function Persona(nombre) {
this.nombre = nombre;
}

Persona.prototype.saludar = function () {
return Hola, soy ${this.nombre};
};

const juan = new Persona("Juan");
```

**Ventajas**

- Compatibilidad total: Funciona en todas las versiones de JavaScript, incluso en entornos muy antiguos.

- Control explícito: Te obliga a entender cómo funciona el prototype, lo cual puede ser educativo.

**Desventajas**

- Verboso y menos intuitivo: La sintaxis puede parecer más engorrosa y menos clara.
- Mayor riesgo de errores: Olvidarse del new, o manipular mal el prototype, puede causar bugs difíciles de rastrear.
- No hay encapsulamiento real: Todo es público, salvo que uses closures para simular privacidad.

<hr>

### Clases (class)

Introducidas en ES6, son azúcar sintáctico sobre el mismo sistema de prototipos. No cambian el modelo subyacente, pero lo hacen más legible.

```js
class Persona {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return `Hola, soy ${this.nombre}`;
  }
}

const juan = new Persona("Juan");
```

**Ventajas**

- Sintaxis más clara y moderna: Más cercana a otros lenguajes orientados a objetos.
- Herencia más simple: extends y super hacen que la herencia sea más legible.
- Encapsulamiento parcial: Con #propiedadesPrivadas (ES2022), se puede lograr privacidad real.

**Desventajas**

- Menos explícito: Puede ocultar el hecho de que todo sigue siendo basado en prototipos.
- No funciona en entornos muy antiguos: Requiere transpilers como Babel si querés compatibilidad con ES5.
- Algunas restricciones: Por ejemplo, los métodos de clase son no enumerables por defecto.

##### ¿Cuáles son las ventajas de usar getters y setters?

### Ventajas

1. **Encapsulamiento**
   Permiten ocultar la implementación interna y exponer solo lo necesario.

```js
get edad() {
  return this._edad + " años";
}
```

2. Validación de datos Podés validar antes de asignar valores.

```js
set edad(valor) {
  if (valor < 0) throw new Error("Edad inválida");
  this._edad = valor;
}
```

3. **Transformación automática**
   Podés modificar el valor antes de devolverlo o guardarlo (como en el ejemplo del `trim()` o `toUpperCase()`).
4. **Interfaz consistente**
   Desde afuera, se usan como propiedades normales, lo que mejora la legibilidad:

   ```js
   persona.nombre = "Ana"; // Parece una propiedad, pero ejecuta lógica
   ```

##### ¿Qué problemas pueden surgir al modificar prototipos nativos como String?

**Problemas al modificar prototipos nativos como String**

- **Colisiones futuras:** tu método puede chocar con funciones estándar en nuevas versiones de JavaScript.
- **Incompatibilidad:** puede romper librerías que dependen del comportamiento original.
- **Mantenimiento difícil:** otros desarrolladores pueden confundirse al ver métodos personalizados en tipos nativos.
- **Rendimiento:** afecta optimizaciones internas del motor JavaScript.
- **Seguridad:** puede introducir vulnerabilidades en entornos compartidos.

Teniendo en cuenta un objeto personPrototype que contiene un método greet.¿qué diferencias encontrás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?

Asignación directa al prototype

```js
Constructor.prototype.greet = personPrototype.greet;
```

**Ventajas**

- Precisa: asignás solo el método que necesitás.
- No sobrescribís el prototype, solo lo extendés.
- Conservás cualquier método o propiedad ya existente en el prototype.

```js
🧩 Usar Object.assignObject.assign(Constructor.prototype, personPrototype);
```

**Ventajas**

- Rápido para copiar múltiples métodos de una vez.
- Útil si personPrototype tiene varios métodos que querés reutilizar.

**Riesgos**

- Puede sobrescribir métodos existentes en Constructor.prototype si hay nombres en conflicto.
- Copia propiedades enumerables, lo que puede incluir cosas no deseadas si personPrototype no está bien definido
