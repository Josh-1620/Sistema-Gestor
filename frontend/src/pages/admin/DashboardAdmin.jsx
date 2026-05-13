import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from "../../context/AuthContext";

export default function DashboardAdmin() {
  const { user } = useAuth();

  // ECO-LORO
 
  const [ecoLoroActivo, setEcoLoroActivo] = useState(false);
  const [mensajeConsola, setMensajeConsola] = useState("Eco-Loro en espera...");
  const [transcript, setTranscript] = useState("");

  // ELEMENTO ENFOCADO
  const [elementoActivo, setElementoActivo] = useState(0);

  // REFS PARA SCROLL
  const refsElementos = useRef([]);

  
  // DATOS
  
  const [listaTramites, setListaTramites] = useState([
    {
      id: 1,
      alumno: "Garcia, Mariana",
      matricula: "20210045",
      tipo: "Certificado de Calificaciones",
      status: "Pendiente"
    },
    {
      id: 2,
      alumno: "Lopez, Carlos",
      matricula: "20190122",
      tipo: "Baja de Asignatura",
      status: "Pendiente"
    }
  ]);

  
  // ELEMENTOS NAVEGABLES
  
  const elementosNavegables = [
    {
      id: "pendientes",
      texto: `Hay ${
        listaTramites.filter(t => t.status === "Pendiente").length
      } trámites pendientes`
    },

    {
      id: "completados",
      texto: `Hay ${
        listaTramites.filter(t => t.status === "Completado").length
      } trámites completados`
    },

    ...listaTramites.map((t) => ({
      id: `tramite-${t.id}`,
      texto: `Alumno ${t.alumno}, trámite ${t.tipo}, estado ${t.status}`
    }))
  ];

  
  // RECONOCIMIENTO DE VOZ
  
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = SpeechRecognition
    ? new SpeechRecognition()
    : null;

  if (recognition) {
    recognition.lang = "es-MX";
    recognition.continuous = true;
    recognition.interimResults = false;
  }

  
  // SINTESIS DE VOZ
  
  const sintetizarVoz = (mensaje) => {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(mensaje);

    utterance.lang = "es-MX";
    utterance.rate = 1;

    window.speechSynthesis.speak(utterance);

    setMensajeConsola(`🦜 Eco-Loro: ${mensaje}`);
  };

  
  // GESTIONAR TRAMITE
  
  const gestionarTramite = (
    id,
    nuevoStatus,
    nombreAlumno
  ) => {
    setListaTramites(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, status: nuevoStatus }
          : t
      )
    );

    sintetizarVoz(
      `Trámite de ${nombreAlumno} actualizado a ${nuevoStatus}`
    );
  };

 
  // ENFOCAR ELEMENTO
  
  const enfocarElemento = (indice) => {
    if (
      indice < 0 ||
      indice >= elementosNavegables.length
    ) {
      return;
    }

    setElementoActivo(indice);

    const elemento = elementosNavegables[indice];

    sintetizarVoz(elemento.texto);

    // SCROLL AUTOMATICO
    refsElementos.current[indice]?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  
  // LEER AUTOMATICAMENTE
  
  useEffect(() => {
    if (!ecoLoroActivo) return;

    const actual =
      elementosNavegables[elementoActivo];

    if (actual) {
      sintetizarVoz(actual.texto);
    }
  }, [elementoActivo]);

 
  // LOGICA DE COMANDOS

  useEffect(() => {
    if (!transcript) return;

    const comando = transcript.toLowerCase();

    setMensajeConsola(
      `🎙️ Comando escuchado: "${comando}"`
    );

    
    // NAVEGACION
   
    if (comando.includes("siguiente")) {
      enfocarElemento(elementoActivo + 1);
    }

    if (comando.includes("anterior")) {
      enfocarElemento(elementoActivo - 1);
    }

    if (comando.includes("leer")) {
      enfocarElemento(elementoActivo);
    }

    
    // ESTATUS
   
    if (comando.includes("estatus")) {
      const pendientes =
        listaTramites.filter(
          t => t.status === "Pendiente"
        ).length;

      sintetizarVoz(
        `Hay ${pendientes} trámites esperando revisión`
      );
    }

  
    // APROBAR
    
    if (comando.includes("autorizar")) {

      // SI ESTA ENFOCADO UN TRAMITE
      const tramiteIndex = elementoActivo - 2;

      if (
        tramiteIndex >= 0 &&
        listaTramites[tramiteIndex]
      ) {

        const tramite =
          listaTramites[tramiteIndex];

        if (tramite.status === "Pendiente") {

          gestionarTramite(
            tramite.id,
            "Completado",
            tramite.alumno
          );

        } else {

          sintetizarVoz(
            "Este trámite ya fue completado"
          );
        }

      } else {

        // SI NO HAY TRAMITE ENFOCADO
        const tramitePendiente =
          listaTramites.find(
            t => t.status === "Pendiente"
          );

        if (tramitePendiente) {

          gestionarTramite(
            tramitePendiente.id,
            "Completado",
            tramitePendiente.alumno
          );

        } else {

          sintetizarVoz(
            "No hay trámites pendientes"
          );
        }
      }
    }

   
    // IR A PENDIENTES
   
    if (comando.includes("ir a pendientes")) {
      enfocarElemento(0);
    }

   
    // IR A COMPLETADOS
    
    if (comando.includes("ir a completados")) {
      enfocarElemento(1);
    }

    setTranscript("");

  }, [
    transcript,
    elementoActivo,
    listaTramites
  ]);

  
  // ACTIVAR / DESACTIVAR
 
  const toggleEcoLoro = () => {

    if (!recognition) {
      alert(
        "Tu navegador no soporta reconocimiento de voz"
      );
      return;
    }

    if (!ecoLoroActivo) {

      setEcoLoroActivo(true);

      try {

        recognition.start();

        sintetizarVoz(
          "Eco Loro activado. Modo administrador. Escuchando comandos."
        );

        recognition.onresult = (event) => {

          const textoEscuchado =
            event.results[
              event.results.length - 1
            ][0].transcript;

          setTranscript(textoEscuchado);
        };

      } catch (e) {

        console.error(
          "Error al iniciar reconocimiento:",
          e
        );
      }

    } else {

      setEcoLoroActivo(false);

      recognition.stop();

      sintetizarVoz(
        "Eco Loro desactivado"
      );
    }
  };

  return (
    <div
      className={`min-h-screen flex transition-colors duration-500 ${
        ecoLoroActivo
          ? 'bg-indigo-50'
          : 'bg-slate-100'
      }`}
    >

      {/* ========================= */}
      {/* SIDEBAR */}
      {/* ========================= */}

      <aside className="w-64 bg-slate-800 text-white hidden md:block border-r border-slate-700">

        <div className="p-6 border-b border-slate-700">

          <span className="text-xl font-bold text-indigo-400">

            EduGestion

            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded ml-2">
              ADMIN
            </span>

          </span>

        </div>

        <nav className="mt-4">

          <a
            href="#"
            className="block py-3 px-6 bg-indigo-600 text-white font-medium"
          >
            Bandeja de Entrada
          </a>

          <a
            href="#"
            className="block py-3 px-6 hover:bg-slate-700 text-slate-300 transition"
          >
            Reportes
          </a>

        </nav>

      </aside>

      {/* ========================= */}
      {/* MAIN */}
      {/* ========================= */}

      <main className="flex-1 p-8 overflow-y-auto">

        {/* HEADER */}

        <header className="flex justify-between items-end mb-8">

          <div>

            <h2 className="text-3xl font-bold text-slate-800">
              Control de Trámites
            </h2>

            <p className="text-slate-500">
              Bienvenido, {user?.name || 'Administrador'}.
            </p>

          </div>

          <div className="flex items-center gap-4">

            <button
              onClick={toggleEcoLoro}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${
                ecoLoroActivo
                  ? 'bg-green-500 text-white shadow-lg shadow-green-200 ring-4 ring-green-100'
                  : 'bg-white border-2 border-slate-300 text-slate-600'
              }`}
            >

              <span className="text-xl">
                {ecoLoroActivo ? '🦜' : '💤'}
              </span>

              {ecoLoroActivo
                ? 'ECO-LORO ACTIVO'
                : 'ACTIVAR ECO-LORO'}

            </button>

            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold uppercase">

              {user?.initials || 'AD'}

            </div>

          </div>

        </header>

        {/* CONSOLA */}

        {ecoLoroActivo && (

          <div className="mb-8 bg-slate-900 text-green-400 p-4 rounded-xl font-mono text-sm shadow-2xl">

            <span className="text-white">
              EcoLoro_Console:
            </span>

            {" "}

            {mensajeConsola}

          </div>

        )}

        {/* ========================= */}
        {/* TARJETAS */}
        {/* ========================= */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

          {/* PENDIENTES */}

          <div
            ref={(el) => refsElementos.current[0] = el}
            className={`bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-400 transition-all duration-300 ${
              elementoActivo === 0
                ? 'ring-4 ring-indigo-500 scale-105'
                : ''
            }`}
          >

            <p className="text-xs font-bold text-slate-400 uppercase">
              Pendientes
            </p>

            <p className="text-2xl font-bold text-slate-800">

              {
                listaTramites.filter(
                  t => t.status === 'Pendiente'
                ).length
              }

            </p>

          </div>

          {/* COMPLETADOS */}

          <div
            ref={(el) => refsElementos.current[1] = el}
            className={`bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-400 transition-all duration-300 ${
              elementoActivo === 1
                ? 'ring-4 ring-indigo-500 scale-105'
                : ''
            }`}
          >

            <p className="text-xs font-bold text-slate-400 uppercase">
              Completados
            </p>

            <p className="text-2xl font-bold text-slate-800">

              {
                listaTramites.filter(
                  t => t.status === 'Completado'
                ).length
              }

            </p>

          </div>

        </div>

        {/* ========================= */}
        {/* TABLA */}
        {/* ========================= */}

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          <table className="w-full text-left">

            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">

              <tr>

                <th className="p-4">Alumno</th>
                <th className="p-4">Trámite</th>
                <th className="p-4">Estatus</th>
                <th className="p-4 text-center">
                  Acciones
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {listaTramites.map((tramite, index) => (

                <tr
                  key={tramite.id}
                  ref={(el) =>
                    refsElementos.current[index + 2] = el
                  }
                  className={`transition-all duration-300 ${
                    elementoActivo === index + 2
                      ? 'bg-indigo-100 ring-2 ring-indigo-500'
                      : 'hover:bg-indigo-50/30'
                  }`}
                >

                  <td className="p-4">

                    <div className="font-bold text-slate-700">

                      {tramite.alumno}

                    </div>

                    <div className="text-xs text-slate-400">

                      Mat: {tramite.matricula}

                    </div>

                  </td>

                  <td className="p-4 text-slate-600 text-sm">

                    {tramite.tipo}

                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        tramite.status === 'Pendiente'
                          ? 'bg-yellow-100 text-yellow-600'
                          : 'bg-green-100 text-green-600'
                      }`}
                    >

                      {tramite.status}

                    </span>

                  </td>

                  <td className="p-4 text-center">

                    {tramite.status === 'Pendiente' && (

                      <button
                        onClick={() =>
                          gestionarTramite(
                            tramite.id,
                            "Completado",
                            tramite.alumno
                          )
                        }
                        className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-600 hover:text-white transition"
                      >

                        Aprobar

                      </button>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}