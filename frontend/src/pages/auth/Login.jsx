import { useState } from "react";
import { useAuth } from "/src/context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  
  const { login } = useAuth();
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const usuarioLogueado = await login(email, password);
    
  
    if (usuarioLogueado && usuarioLogueado.role === "admin") {
      navigate("/admin/dashboard"); 
    } else {
      navigate("/dashboard"); 
    }
    
   
    
  } catch (error) {
    console.error("Error en el componente Login:", error);
  }

};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 p-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md border border-slate-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
            Bienvenido de nuevo
          </h1>
          <p className="text-slate-500 mt-2">Ingresa tus credenciales para acceder</p>
        </div>

        
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              placeholder="nombre@ejemplo.com"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700">
                Contraseña
              </label>
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                ¿La olvidaste?
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
              className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Iniciar Sesión
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-slate-600">
          ¿No tienes una cuenta?{' '}
          <a href="#" className="font-bold text-blue-600 hover:underline">
            Regístrate gratis
          </a>
        </p>
      </div>
    </div>
  );
}