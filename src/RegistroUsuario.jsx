import { useState } from 'react'

function RegistroUsuario() {
  // Parte 1: useState con objeto
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: ""
  })

  // Parte 2: Estado para errores
  const [errores, setErrores] = useState({})

  // Parte 1: handleChange
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prevForm => ({
      ...prevForm,
      [name]: value
    }))
    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: "" }))
    }
  }

  // Parte 2: Validación
  const validar = () => {
    const nuevosErrores = {}
    if (!form.nombre.trim()) nuevosErrores.nombre = "Nombre obligatorio"
    if (!form.email.includes("@")) nuevosErrores.email = "Email debe contener @"
    if (form.password.length < 6) nuevosErrores.password = "Contraseña mínimo 6 caracteres"
    return nuevosErrores
  }

  // Parte 3: handleSubmit
  const handleSubmit = (e) => {
    e.preventDefault() // Evitar recarga
    const erroresValidacion = validar()
    
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion)
      return // Detener si hay errores
    }

    console.log("✅ Datos válidos enviados:", form)
    // Reset opcional
    setForm({ nombre: "", email: "", password: "" })
    setErrores({})
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '10px' }}>
        <input
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Nombre"
          style={errores.nombre ? { border: '2px solid red' } : {}}
        />
        {errores.nombre && <span style={{ color: 'red', fontSize: '12px' }}>{errores.nombre}</span>}
      </div>

      <div style={{ marginBottom: '10px' }}>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          style={errores.email ? { border: '2px solid red' } : {}}
        />
        {errores.email && <span style={{ color: 'red', fontSize: '12px' }}>{errores.email}</span>}
      </div>

      <div style={{ marginBottom: '10px' }}>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Contraseña"
          style={errores.password ? { border: '2px solid red' } : {}}
        />
        {errores.password && <span style={{ color: 'red', fontSize: '12px' }}>{errores.password}</span>}
      </div>

      <button type="submit">Registrarse</button>
    </form>
  )
}

export default RegistroUsuario