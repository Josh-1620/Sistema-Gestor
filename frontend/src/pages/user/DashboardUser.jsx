// src/pages/user/DashboardUser.jsx
import { useState } from "react";
import {userState} from "react"
export default function DashboardUser() {
  const[tramiteSeleccionado, setTramiteSeleccionado] =useState(null);
  const [informacion, setInformacion] = useState("");
  const [motivo, setMotivo]= useState("");
  return (
    <div class="min-h-screen bg-slate-100 flex">
  <aside class="w-64 bg-slate-900 text-white hidden md:block">
    <div class="p-6">
      <span class="text-xl font-bold text-blue-400">EduGestión</span>
    </div>
    <nav class="mt-4">
      <a href="#" class="block py-3 px-6 bg-blue-600 text-white">Inicio</a>
      <a href="#" class="block py-3 px-6 hover:bg-slate-800 text-slate-300 transition">Mis Solicitudes</a>
      <a href="#" class="block py-3 px-6 hover:bg-slate-800 text-slate-300 transition">Documentos</a>
      <a href="#" class="block py-3 px-6 hover:bg-slate-800 text-slate-300 transition">Perfil</a>
    </nav>
  </aside>

  <main class="flex-1 p-8">
    <header class="flex justify-between items-center mb-8">
      <h2 class="text-2xl font-bold text-slate-800">Panel de Trámites</h2>
      <div class="flex items-center space-x-4">
        <span class="text-slate-600 text-sm">Hola, Juan Pérez</span>
        <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">JP</div>
      </div>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
        <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800">Constancia de Estudios</h3>
        <p class="text-sm text-slate-500 mt-2">Solicita un documento oficial que acredite tu inscripción vigente.</p>
        <button class="mt-4 text-blue-600 font-semibold text-sm hover:text-blue-800">Iniciar solicitud →</button>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
        <div class="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m4 0h1m-7 4h12a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800">Credencial Digital</h3>
        <p class="text-sm text-slate-500 mt-2">Reposición o actualización de fotografía para tu identificación escolar.</p>
        <button class="mt-4 text-blue-600 font-semibold text-sm hover:text-blue-800">Iniciar solicitud →</button>
      </div>

      <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition">
        <div class="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h3 class="text-lg font-bold text-slate-800">Baja Temporal</h3>
        <p class="text-sm text-slate-500 mt-2">Proceso para suspender estudios por un periodo determinado.</p>
        <button class="mt-4 text-blue-600 font-semibold text-sm hover:text-blue-800">Iniciar solicitud →</button>
      </div>
    </div>

    <div class="mt-10 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div class="p-4 border-b border-slate-100 font-bold text-slate-700">Mis Trámites Recientes</div>
      <table class="w-full text-left border-collapse">
        <thead class="bg-slate-50 text-slate-500 text-sm">
          <tr>
            <th class="p-4">Folio</th>
            <th class="p-4">Trámite</th>
            <th class="p-4">Fecha</th>
            <th class="p-4">Estatus</th>
          </tr>
        </thead>
        <tbody class="text-slate-700">
          <tr class="border-b border-slate-50 hover:bg-slate-50 transition">
            <td class="p-4 font-mono text-xs">#TR-8821</td>
            <td class="p-4">Certificado Parcial</td>
            <td class="p-4">22 Mar 2026</td>
            <td class="p-4"><span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-medium">En Revisión</span></td>
          </tr>
          <tr class="border-b border-slate-50 hover:bg-slate-50 transition">
            <td class="p-4 font-mono text-xs">#TR-7540</td>
            <td class="p-4">Constancia Simple</td>
            <td class="p-4">15 Mar 2026</td>
            <td class="p-4"><span class="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Completado</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</div>
  );
}