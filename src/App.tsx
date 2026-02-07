import './App.css'

function App() {


  return (
    <>
    <h1>
      Formulario
    </h1>
      <form>
        <fieldset>
          <label htmlFor="username">Usuario: </label>
          <input type="text" id="username" 
          />
        </fieldset>
        <fieldset>
          <label htmlFor="password">Contraseña: </label>
          <input type="password" id="" 
          />
        </fieldset>
        <fieldset>
          <label htmlFor="gender">Genero: </label>
          <select name="gender" id="gender">
            <option value=""></option>
            <option value="male">Hombre</option>
            <option value="female">Mujer</option>
          </select>
        </fieldset>
        <fieldset>
          <label htmlFor="email">Correo: </label>
          <input type="email" id="email"
          />
        </fieldset>
        <fieldset>
          <label htmlFor="start">Fecha de nacimiento: </label>
          <input type="date" id="start" name="trip-start" value="" min="1900-01-01" max="2008-12-31" />
        </fieldset>
        <fieldset>
          <label htmlFor="country">Pais: </label>
          <select name="country" id="country">
            <option value="spain">España</option>
            <option value="venezuela">Venezuela</option>
            <option value="usa">Estados unidos</option>
          </select>
        </fieldset>
      </form>
    </>
  )
}

export default App
