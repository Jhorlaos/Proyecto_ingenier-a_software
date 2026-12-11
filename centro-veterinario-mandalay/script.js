// =========================================================================
// 1. DATOS DE SERVICIOS REALES — CENTRO VETERINARIO MANDALAY
// =========================================================================
const SERVICES = [
  { id: 'consulta', icon: '🩺', name: 'Consultorio Médico', desc: 'Medicina general, controles y seguimiento clínico.', cat: 'clinica', tab: 'consulta', preset: 'consulta' },
  { id: 'cirugia', icon: '🏥', name: 'Cirugías y Hospitalización', desc: 'Quirófano equipado y monitoreo postoperatorio.', cat: 'clinica', tab: 'consulta', preset: 'consulta' },
  { id: 'vacuna', icon: '💉', name: 'Vacunación y Profilaxis', desc: 'Esquemas completos y limpieza dental profesional.', cat: 'clinica', tab: 'consulta', preset: 'vacuna' },
  { id: 'lab', icon: '🔬', name: 'Laboratorio y Radiología', desc: 'Exámenes clínicos e imagenología en la misma sede.', cat: 'clinica', tab: 'consulta', preset: 'lab' },
  { id: 'peluqueria', icon: '✂️', name: 'Peluquería Canina', desc: 'Baño higiénico, medicado y corte estético por raza.', cat: 'estetica', tab: 'peluqueria', preset: 'basico' },
  { id: 'guarderia', icon: '🐾', name: 'Guardería', desc: 'Cuidado supervisado por horas o estadías cortas.', cat: 'estetica', tab: 'consulta', preset: 'consulta' },
  { id: 'viaje', icon: '✈️', name: 'Certificados de Viaje', desc: 'Nacional e internacional + asesoría requisitos ICA.', cat: 'viajes', tab: 'viaje', preset: 'internacional', highlight: true },
  { id: 'drogueria', icon: '🛍️', name: 'Droguería y Concentrados', desc: 'Alimentos medicados, farmacia y accesorios.', cat: 'estetica', tab: 'consulta', preset: 'consulta' },
  { id: 'domicilio', icon: '🏠', name: 'Servicio a Domicilio', desc: 'Recogida para peluquería, consultas y entregas.', cat: 'viajes', tab: 'consulta', preset: 'ambulancia' },
  { id: 'ambulancia', icon: '🚑', name: 'Ambulancia Veterinaria', desc: 'Traslado seguro y atención prioritaria en Kennedy.', cat: 'viajes', tab: 'consulta', preset: 'ambulancia' }
];

const COP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const CLINIC_WA = '573153326818';

function offsetDateISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

// =========================================================================
// 2. NAVEGACIÓN MÓVIL, HEADER Y VISTA PREVIEW TELÉFONO
// =========================================================================
function setupHeaderAndMobileNav() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const headerNavDrawer = document.getElementById('headerNavDrawer');
  const mobilePreviewToggle = document.getElementById('mobilePreviewToggle');

  if (mobileMenuBtn && headerNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = headerNavDrawer.classList.toggle('is-open');
      headerNavDrawer.classList.toggle('hidden', !isOpen);
      headerNavDrawer.classList.toggle('flex', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
    });

    headerNavDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        if (window.innerWidth < 768 || document.body.classList.contains('phone-preview-mode')) {
          headerNavDrawer.classList.remove('is-open', 'flex');
          headerNavDrawer.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
          mobileMenuBtn.textContent = '☰';
        }
      });
    });
  }

  if (mobilePreviewToggle) {
    mobilePreviewToggle.addEventListener('click', () => {
      const active = document.body.classList.toggle('phone-preview-mode');
      mobilePreviewToggle.textContent = active ? '🖥️ Vista escritorio' : '📱 Vista móvil';
      mobilePreviewToggle.classList.toggle('bg-emerald-600', active);
      mobilePreviewToggle.classList.toggle('text-white', active);
    });
  }
}

// =========================================================================
// 3. RENDER Y FILTRO DE SERVICIOS
// =========================================================================
function renderServices(filter = 'all') {
  const grid = document.getElementById('servicesGrid');
  const items = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.cat === filter);

  grid.innerHTML = items.map((s) => `
    <button type="button" data-service-tab="${s.tab}" data-service-preset="${s.preset}"
      class="service-card-btn text-left group bg-[var(--card)] border ${s.highlight ? 'border-emerald-500 ring-1 ring-emerald-500/30' : 'border-[var(--border)]'} hover:border-emerald-500 rounded-2xl p-4 flex flex-col justify-between gap-2.5 transition shadow-sm">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-xl" aria-hidden="true">${s.icon}</span>
          ${s.highlight ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-600/15 text-emerald-700">Alta demanda</span>' : ''}
        </div>
        <h3 class="text-xs font-bold leading-snug group-hover:text-emerald-600 transition">${s.name}</h3>
        <p class="text-xs text-[var(--muted-foreground)] leading-relaxed">${s.desc}</p>
      </div>
      <span class="text-xs font-semibold text-emerald-600">Solicitar →</span>
    </button>
  `).join('');

  grid.querySelectorAll('.service-card-btn').forEach((card) => {
    card.addEventListener('click', () => {
      selectServiceCard(card.dataset.serviceTab, card.dataset.servicePreset);
    });
  });
}

function selectServiceCard(tab, preset) {
  if (tab === 'consulta' && preset) {
    document.getElementById('consultType').value = preset;
  }
  if (tab === 'viaje' && preset) {
    document.getElementById('travelScope').value = preset;
  }
  openBookingTab(tab, true);
}

// =========================================================================
// 4. LÓGICA DEL RESERVADOR INTELIGENTE
// =========================================================================
let activeBookingTab = 'peluqueria';

function openBookingTab(tabName, shouldScroll = true) {
  activeBookingTab = tabName;
  ['peluqueria', 'viaje', 'consulta'].forEach((t) => {
    const panel = document.getElementById(`panel-${t}`);
    const btn = document.getElementById(`tab-${t}`);
    const active = t === tabName;
    panel.classList.toggle('hidden', !active);
    btn.setAttribute('aria-selected', String(active));
    btn.className = active
      ? 'booking-tab px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-bold bg-emerald-600 text-white transition text-center'
      : 'booking-tab px-2.5 sm:px-3.5 py-2 rounded-lg text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition text-center';
  });
  updateBookingSummary();
  if (shouldScroll) {
    document.getElementById('reservador').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function computeBookingData() {
  const owner = document.getElementById('ownerName').value.trim() || 'Cliente';
  const phone = document.getElementById('ownerPhone').value.trim() || 'Sin teléfono';
  const pet = document.getElementById('petName').value.trim() || 'Mi mascota';

  if (activeBookingTab === 'peluqueria') {
    const size = document.getElementById('groomSize').value;
    const coat = document.getElementById('groomCoat').value;
    const pkg = document.querySelector('input[name="groomPkg"]:checked').value;
    const date = document.getElementById('groomDate').value;
    const slot = document.getElementById('groomSlot').value;
    const pickup = document.getElementById('groomPickup').checked;

    const baseBySize = { pequeno: 42000, mediano: 56000, grande: 74000 }[size];
    const pkgExtra = { basico: 0, corte: 16000, spa: 24000 }[pkg];
    const coatExtra = coat === 'largo' ? 10000 : 0;
    const pickupExtra = pickup ? 12000 : 0;
    const total = baseBySize + pkgExtra + coatExtra + pickupExtra;

    const sizeLabel = { pequeno: 'Pequeño (<10 kg)', mediano: 'Mediano (10–25 kg)', grande: 'Grande (>25 kg)' }[size];
    const pkgLabel = { basico: 'Baño Higiénico', corte: 'Baño + Corte Estético', spa: 'Spa + Baño Medicado' }[pkg];

    const waMsg = [
      `Hola Centro Veterinario Mandalay 🐾`,
      `Quiero confirmar una *reserva de Peluquería Canina*:`,
      `• Dueño: ${owner} (${phone})`,
      `• Mascota: ${pet} — ${sizeLabel}`,
      `• Servicio: ${pkgLabel}${coat === 'largo' ? ' (pelo largo)' : ''}`,
      `• Fecha y turno: ${date} · ${slot}`,
      `• Domicilio: ${pickup ? 'Sí, recoger y entregar (+ $12.000)' : 'Llevo a la clínica (Cra. 78 # 4-06)'}`,
      `• Tarifa estimada: ${COP.format(total)} COP`
    ].join('\n');

    return {
      badge: 'Peluquería Canina',
      price: total,
      rows: [
        ['Mascota / Dueño', `${pet} (${owner})`],
        ['Paquete', pkgLabel],
        ['Tamaño y pelaje', `${sizeLabel} · ${coat === 'largo' ? 'Largo' : 'Corto'}`],
        ['Fecha y hora', `${date} · ${slot}`],
        ['Recogida domicilio', pickup ? 'Incluida (+ $12.000)' : 'En clínica Mandalay']
      ],
      waMsg,
      simFlow: 'peluqueria'
    };
  }

  if (activeBookingTab === 'viaje') {
    const scope = document.getElementById('travelScope').value;
    const dest = document.getElementById('travelDest').value.trim() || 'Por confirmar';
    const date = document.getElementById('travelDate').value;
    const cabin = document.getElementById('travelCabin').value;
    const hasRabies = document.getElementById('chkRabies').checked;
    const hasDeworm = document.getElementById('chkDeworm').checked;
    const hasChip = document.getElementById('chkChip').checked;

    let total = scope === 'internacional' ? 140000 : 85000;
    const pending = [];
    if (!hasRabies) { total += 45000; pending.push('Aplicar vacuna antirrábica (+ $45.000)'); }
    if (!hasDeworm) { total += 35000; pending.push('Desparasitación interna/externa certificada (+ $35.000)'); }
    if (scope === 'internacional' && !hasChip) { total += 95000; pending.push('Implante de Microchip ISO 15 dígitos (+ $95.000)'); }

    const box = document.getElementById('travelChecklistBox');
    const parsedDiff = date ? Math.ceil((new Date(`${date}T12:00:00`) - new Date()) / (1000 * 60 * 60 * 24)) : NaN;
    const daysLabel = Number.isFinite(parsedDiff) ? `${Math.max(0, parsedDiff)} días para el vuelo` : 'Fecha por definir';
    box.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <strong class="text-emerald-700">Diagnóstico de requisitos (${daysLabel})</strong>
        <span class="font-semibold">${scope === 'internacional' ? 'Internacional / ICA' : 'Nacional'}</span>
      </div>
      ${pending.length === 0
        ? '<p class="text-emerald-700">✅ ¡Excelente! Solo requieres valoración física y emisión del Certificado de Salud Veterinario.</p>'
        : `<p class="text-[var(--muted-foreground)]">Recomendamos incluir en la cita:</p>
           <ul class="list-disc pl-4 space-y-0.5">${pending.map((p) => `<li>${p}</li>`).join('')}</ul>`
      }
    `;

    const waMsg = [
      `Hola Centro Veterinario Mandalay ✈️🐾`,
      `Solicito trámite de *Certificado de Viaje (${scope.toUpperCase()})*:`,
      `• Dueño: ${owner} (${phone})`,
      `• Mascota: ${pet}`,
      `• Destino y vuelo: ${dest} (${date}) · En ${cabin}`,
      `• Requisitos pendientes: ${pending.length ? pending.join('; ') : 'Ninguno, solo certificado de salud'}`,
      `• Estimado inicial: ${COP.format(total)} COP`
    ].join('\n');

    return {
      badge: 'Certificado de Viaje',
      price: total,
      rows: [
        ['Mascota / Dueño', `${pet} (${owner})`],
        ['Tipo y destino', `${scope === 'internacional' ? 'Internacional' : 'Nacional'} · ${dest}`],
        ['Fecha de viaje', `${date} (${cabin})`],
        ['Adicionales sugeridos', pending.length ? `${pending.length} requisito(s)` : 'Solo certificado']
      ],
      waMsg,
      simFlow: 'vacuna'
    };
  }

  const type = document.getElementById('consultType').value;
  const mode = document.getElementById('consultMode').value;
  const date = document.getElementById('consultDate').value;
  const slot = document.getElementById('consultSlot').value;
  const notes = document.getElementById('consultNotes').value.trim();

  const map = {
    consulta: { label: 'Consulta médica general', price: 55000 },
    vacuna: { label: 'Vacunación / refuerzo', price: 65000 },
    profilaxis: { label: 'Valoración profilaxis dental', price: 55000 },
    lab: { label: 'Laboratorio / Radiología', price: 95000 },
    ambulancia: { label: 'Domicilio / Ambulancia', price: 85000 }
  };
  const item = map[type];
  const homeExtra = (mode === 'domicilio' && type !== 'ambulancia') ? 25000 : 0;
  const total = item.price + homeExtra;

  const waMsg = [
    `Hola Centro Veterinario Mandalay 🩺🐾`,
    `Quiero agendar *${item.label}*:`,
    `• Dueño: ${owner} (${phone})`,
    `• Mascota: ${pet}`,
    `• Modalidad: ${mode === 'domicilio' ? 'A domicilio' : 'En clínica (Cra. 78 # 4-06)'}`,
    `• Fecha y hora: ${date} · ${slot}`,
    notes ? `• Notas: ${notes}` : null,
    `• Valor estimado: ${COP.format(total)} COP`
  ].filter(Boolean).join('\n');

  return {
    badge: item.label,
    price: total,
    rows: [
      ['Mascota / Dueño', `${pet} (${owner})`],
      ['Servicio', item.label],
      ['Modalidad', mode === 'domicilio' ? 'A domicilio' : 'En clínica Mandalay'],
      ['Fecha y hora', `${date} · ${slot}`]
    ],
    waMsg,
    simFlow: 'vacuna'
  };
}

function updateBookingSummary() {
  document.querySelectorAll('#groomPackageGroup label').forEach((lbl) => {
    const checked = lbl.querySelector('input').checked;
    lbl.className = checked
      ? 'cursor-pointer border border-emerald-500 bg-emerald-600/10 rounded-xl p-3 flex flex-col gap-1 transition'
      : 'cursor-pointer border border-[var(--border)] bg-[var(--background)] rounded-xl p-3 flex flex-col gap-1 transition';
  });

  const data = computeBookingData();
  document.getElementById('summaryBadge').textContent = data.badge;
  document.getElementById('summaryPrice').textContent = `${COP.format(data.price)} COP`;
  document.getElementById('summaryDetails').innerHTML = data.rows.map(([k, v]) => `
    <div class="flex justify-between gap-3">
      <dt class="text-[var(--muted-foreground)]">${k}</dt>
      <dd class="font-semibold text-right">${v}</dd>
    </div>
  `).join('');
}

// =========================================================================
// 5. SIMULADOR EN VIVO DE RECORDATORIOS WHATSAPP
// =========================================================================
let simTimers = [];
let simRecovered = 0;
let simConfirmedCount = 0;

function applySimPreset(owner, pet, flow, ticket) {
  document.getElementById('simOwner').value = owner;
  document.getElementById('simPet').value = pet;
  document.getElementById('simFlow').value = flow;
  document.getElementById('simTicket').value = ticket;
  runFullSimulation();
}

function getSimSteps() {
  const owner = (document.getElementById('simOwner').value.trim() || 'Carolina').split(' ')[0];
  const pet = document.getElementById('simPet').value.trim() || 'Rocky';
  const flow = document.getElementById('simFlow').value;
  const ticket = Number(document.getElementById('simTicket').value) || 55000;

  if (flow === 'vacuna') {
    return [
      {
        tag: '⏰ 24 horas antes de la cita',
        time: '09:00 a.m.',
        text: `Hola ${owner} 👋 Te recordamos tu cita mañana para *${pet}* en *Centro Veterinario Mandalay* (Cra. 78 # 4-06). ¿Confirmas asistencia?`,
        actions: [
          { label: '✅ Sí, confirmo cita', reply: 'Sí, ahí estaremos puntuales 👍', botFollowup: `¡Perfecto ${owner}! Te esperamos con ${pet}. Turno confirmado ✅`, value: 0 },
          { label: '📅 Reprogramar', reply: '¿Podemos pasarla para el sábado?', botFollowup: `¡Claro! Te abrimos espacio el sábado a las 10:30 a.m. para ${pet} 🐾`, value: 0 }
        ]
      },
      {
        tag: '💊 Día +85 · Recordatorio de Desparasitación',
        time: '10:15 a.m.',
        text: `Hola ${owner} 🐾 Han pasado casi 3 meses desde el último control de *${pet}*. Ya es momento de su *desparasitación trimestral* para mantenerlo protegido. ¿Te separamos turno o te enviamos la dosis a domicilio?`,
        actions: [
          { label: '🏠 Enviar a domicilio', reply: 'Por favor envíenmela a domicilio en Mandalay', botFollowup: `¡Listo ${owner}! Pedido de desparasitante para ${pet} agendado para hoy en la tarde (${COP.format(45000)}) 🛵`, value: 45000 },
          { label: '🩺 Agendar en clínica', reply: 'Mejor lo llevo este viernes', botFollowup: `¡Súper! Queda agendado ${pet} para el viernes a las 11:00 a.m. ✅`, value: 55000 }
        ]
      },
      {
        tag: '🦷 Día +180 · Campaña Profilaxis Dental',
        time: '02:30 p.m.',
        text: `Hola ${owner} ✨ En *Centro Veterinario Mandalay* tenemos jornada preventiva de *profilaxis dental* para ${pet}. ¿Quieres valoración sin filas esta semana?`,
        actions: [
          { label: '✨ Sí, quiero valoración', reply: 'Sí, me interesa la profilaxis para ' + pet, botFollowup: `¡Genial ${owner}! Reservamos valoración dental para ${pet} (${COP.format(ticket)}) 🦷`, value: ticket }
        ]
      },
      {
        tag: '💉 Día +350 · Alerta Refuerzo Vacuna Anual',
        time: '09:30 a.m.',
        text: `¡Hola ${owner}! 💉 En 15 días vence el esquema anual de vacunas de *${pet}*. Si agendas esta semana incluimos revisión general de cortesía. ¿Te reservo turno?`,
        actions: [
          { label: '💉 Reservar refuerzo anual', reply: 'Gracias por avisar, sepárenme el sábado', botFollowup: `¡Turno confirmado para refuerzo anual de ${pet} este sábado 10:00 a.m.! (${COP.format(80000)}) 🎉`, value: 80000 }
        ]
      }
    ];
  }

  if (flow === 'concentrado') {
    return [
      {
        tag: '⏰ 24 horas antes · Confirmación',
        time: '08:45 a.m.',
        text: `Hola ${owner} 👋 Gracias por confiar en *Centro Veterinario Mandalay* para el cuidado de *${pet}*. Recuerda que también llevamos su concentrado a domicilio sin costo adicional en el sector.`,
        actions: [
          { label: '👍 Guardar contacto', reply: '¡Excelente, gracias!', botFollowup: `¡Aquí estamos siempre para ${pet}! 🐾`, value: 0 }
        ]
      },
      {
        tag: '🦴 Día +28 · Recompra Automática de Concentrado',
        time: '11:00 a.m.',
        text: `Hola ${owner} 🦴 Calculamos que el bulto de concentrado de *${pet}* está por acabarse esta semana. ¿Te enviamos uno nuevo hoy a domicilio para que no tengas que cargarlo?`,
        actions: [
          { label: '🛵 Sí, enviar bulto hoy', reply: '¡Uff me salvaste! Envíame el mismo de siempre', botFollowup: `¡Pedido confirmado! Enviamos el concentrado de ${pet} hoy antes de las 5 p.m. (${COP.format(ticket)}) 🛵✅`, value: ticket }
        ]
      },
      {
        tag: '✂️ Día +35 · Recordatorio Baño + Uñas',
        time: '03:10 p.m.',
        text: `Hola ${owner} ✂️ *${pet}* ya cumple el mes desde su último baño. Tenemos cupo este sábado en peluquería canina con recogida en puerta. ¿Lo separamos?`,
        actions: [
          { label: '✂️ Sí, separar peluquería', reply: 'Sí por favor, con recogida a las 10 a.m.', botFollowup: `¡Agendado! Pasamos por ${pet} el sábado a las 10:00 a.m. (${COP.format(65000)}) 🐾`, value: 65000 }
        ]
      },
      {
        tag: '💊 Día +85 · Desparasitación Trimestral',
        time: '09:40 a.m.',
        text: `Hola ${owner} 💊 Ya toca el refuerzo de desparasitación de *${pet}*. Podemos incluirlo junto a tu próximo pedido de concentrado.`,
        actions: [
          { label: '✅ Incluir en pedido', reply: 'Sí, agrégalo al próximo domicilio', botFollowup: `¡Agregado al pedido de ${pet}! (${COP.format(45000)}) ✅`, value: 45000 }
        ]
      }
    ];
  }

  return [
    {
      tag: '⏰ 24 horas antes · Confirmación de turno',
      time: '09:00 a.m.',
      text: `Hola ${owner} 👋 Te recordamos la cita de *${pet}* mañana en *Centro Veterinario Mandalay* (Cra. 78 # 4-06). Responde para confirmar tu turno:`,
      actions: [
        { label: '✅ Sí, confirmo', reply: 'Confirmo asistencia para mañana 👍', botFollowup: `¡Gracias ${owner}! Te esperamos con ${pet}. Cero filas garantizadas ✅`, value: 0 },
        { label: '🔄 Cambiar hora', reply: '¿Tienen espacio a las 2 p.m.?', botFollowup: `¡Listo! Cambiado a las 2:00 p.m. para ${pet} 🐾`, value: 0 }
      ]
    },
    {
      tag: '✂️ Día +28 · Recordatorio de Baño Mensual',
      time: '10:30 a.m.',
      text: `Hola ${owner} 🛁 Ya casi se cumplen 30 días desde el último baño de *${pet}* en *Centro Veterinario Mandalay*. Tenemos cupo disponible este viernes y sábado. ¿Te reservamos su turno?`,
      actions: [
        { label: '✅ Sí, separar sábado', reply: '¡Sí! Sepárame el sábado a las 11 a.m.', botFollowup: `¡Confirmado ${owner}! Turno de peluquería para ${pet} el sábado 11:00 a.m. (${COP.format(ticket)}) ✂️🐾`, value: ticket },
        { label: '🏠 Con recogida a domicilio', reply: 'Sí, pero con recogida a domicilio', botFollowup: `¡Hecho! Recogemos a ${pet} el sábado en la mañana (${COP.format(ticket + 12000)}) 🚐✅`, value: ticket + 12000 }
      ]
    },
    {
      tag: '💊 Día +85 · Desparasitación Trimestral',
      time: '02:00 p.m.',
      text: `Hola ${owner} 💊 Han pasado 3 meses desde la última desparasitación de *${pet}*. ¿Quieres aplicarla en su próximo baño o que te la enviemos a domicilio?`,
      actions: [
        { label: '💊 Agregar al próximo baño', reply: 'Aplíquenla en el próximo baño por favor', botFollowup: `¡Anotado en la historia de ${pet}! (${COP.format(42000)}) ✅`, value: 42000 }
      ]
    },
    {
      tag: '💉 Día +350 · Refuerzo Vacuna Anual',
      time: '09:15 a.m.',
      text: `Hola ${owner} 💉 En 15 días se cumple el refuerzo anual de vacunas de *${pet}*. Agenda hoy por aquí y te regalamos corte de uñas y limpieza de oídos.`,
      actions: [
        { label: '💉 Agendar vacuna anual', reply: '¡Qué buen detalle! Agéndame este martes', botFollowup: `¡Cita de vacunación anual para ${pet} confirmada el martes! (${COP.format(75000)}) 🎉`, value: 75000 }
      ]
    }
  ];
}

function updateSimCounters() {
  document.getElementById('simRecoveredAmount').textContent = `${COP.format(simRecovered)} COP`;
  document.getElementById('simRecoveredCount').textContent = `${simConfirmedCount} ${simConfirmedCount === 1 ? 'cita confirmada' : 'citas confirmadas'} por el cliente`;
}

function clearSimTimers() {
  simTimers.forEach((id) => clearTimeout(id));
  simTimers = [];
}

function resetSimulation(showPlaceholder = true) {
  clearSimTimers();
  simRecovered = 0;
  simConfirmedCount = 0;
  updateSimCounters();
  const body = document.getElementById('waChatBody');
  body.innerHTML = showPlaceholder
    ? `<div class="flex justify-center"><span class="px-2.5 py-1 rounded-lg bg-white/85 text-slate-700 text-[11px] font-medium shadow-sm">Listo para simular · Presiona "▶ Simular envío automático"</span></div>`
    : '';
  document.getElementById('waStatusText').textContent = 'Automatización activa · En línea';
}

function formatWaText(str) {
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>');
}

function appendTypingIndicator() {
  const body = document.getElementById('waChatBody');
  const el = document.createElement('div');
  el.id = 'waTyping';
  el.className = 'wa-bubble-in inline-flex items-center gap-1 px-3 py-2';
  el.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span><span class="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span><span class="w-1.5 h-1.5 rounded-full bg-slate-500 typing-dot"></span>';
  body.appendChild(el);
  body.scrollTop = body.scrollHeight;
  document.getElementById('waStatusText').textContent = 'escribiendo recordatorio...';
}

function removeTypingIndicator() {
  const el = document.getElementById('waTyping');
  if (el) el.remove();
  document.getElementById('waStatusText').textContent = 'Automatización activa · En línea';
}

function appendStepMessage(step) {
  const body = document.getElementById('waChatBody');

  const pill = document.createElement('div');
  pill.className = 'flex justify-center pt-1 animate-msg';
  pill.innerHTML = `<span class="px-2.5 py-0.5 rounded-full bg-slate-800/80 text-white text-[10px] font-semibold tracking-wide shadow-sm">${step.tag}</span>`;
  body.appendChild(pill);

  const wrap = document.createElement('div');
  wrap.className = 'max-w-[90%] space-y-1.5 animate-msg';

  const bubble = document.createElement('div');
  bubble.className = 'wa-bubble-in px-3 py-2 leading-relaxed';
  bubble.innerHTML = `
    <p>${formatWaText(step.text)}</p>
    <div class="text-right text-[10px] text-slate-500 mt-1">${step.time}</div>
  `;
  wrap.appendChild(bubble);

  const actionsRow = document.createElement('div');
  actionsRow.className = 'flex flex-wrap gap-1.5';
  step.actions.forEach((act) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'px-2.5 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-[#008069] border border-emerald-600/30 font-semibold text-[11px] shadow-sm transition';
    btn.textContent = act.label;
    btn.addEventListener('click', () => {
      actionsRow.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
        b.className = 'px-2.5 py-1 rounded-xl bg-white/60 text-slate-400 border border-slate-200 text-[11px] cursor-default';
      });

      const out = document.createElement('div');
      out.className = 'flex justify-end animate-msg';
      out.innerHTML = `
        <div class="wa-bubble-out max-w-[85%] px-3 py-2 leading-relaxed">
          <p>${formatWaText(act.reply)}</p>
          <div class="text-right text-[10px] text-slate-500 mt-0.5">${step.time} <span class="text-sky-500 font-bold">✓✓</span></div>
        </div>
      `;
      body.appendChild(out);
      body.scrollTop = body.scrollHeight;

      setTimeout(() => {
        const resp = document.createElement('div');
        resp.className = 'max-w-[88%] animate-msg';
        resp.innerHTML = `
          <div class="wa-bubble-in px-3 py-2 leading-relaxed border-l-2 border-emerald-500">
            <p>${formatWaText(act.botFollowup)}</p>
            <div class="text-right text-[10px] text-slate-500 mt-0.5">${step.time}</div>
          </div>
        `;
        body.appendChild(resp);
        body.scrollTop = body.scrollHeight;

        if (act.value > 0) {
          simRecovered += act.value;
        }
        simConfirmedCount += 1;
        updateSimCounters();
      }, 420);
    });
    actionsRow.appendChild(btn);
  });
  wrap.appendChild(actionsRow);

  body.appendChild(wrap);
  body.scrollTop = body.scrollHeight;
}

function runFullSimulation() {
  resetSimulation(false);
  const steps = getSimSteps();
  let delay = 150;
  steps.forEach((step) => {
    simTimers.push(setTimeout(() => appendTypingIndicator(), delay));
    delay += 650;
    simTimers.push(setTimeout(() => {
      removeTypingIndicator();
      appendStepMessage(step);
    }, delay));
    delay += 800;
  });
}

function triggerSingleStep(index) {
  const steps = getSimSteps();
  const step = steps[index] || steps[0];
  const body = document.getElementById('waChatBody');
  if (body.children.length === 1 && body.textContent.includes('Simular envío')) {
    body.innerHTML = '';
  }
  appendTypingIndicator();
  setTimeout(() => {
    removeTypingIndicator();
    appendStepMessage(step);
  }, 450);
}

// =========================================================================
// 6. CALCULADORA ROI MENSUAL
// =========================================================================
function updateROI() {
  const clients = Number(document.getElementById('roiClients').value);
  const rate = Number(document.getElementById('roiRate').value);
  const avgTicket = 70000;
  const planCost = 280000;

  const visits = Math.round(clients * (rate / 100));
  const monthlyRev = visits * avgTicket;
  const netGain = monthlyRev - planCost;
  const roiX = (monthlyRev / planCost).toFixed(1);

  document.getElementById('roiClientsVal').textContent = `${clients} clientes`;
  document.getElementById('roiRateVal').textContent = `${rate}% (${visits} citas/mes)`;
  document.getElementById('roiMonthlyRev').textContent = COP.format(monthlyRev);
  document.getElementById('roiNetGain').textContent = COP.format(netGain);
  document.getElementById('roiBadge').textContent = `ROI ${roiX}x`;
}

// =========================================================================
// 7. INICIALIZACIÓN DE EVENTOS AL CARGAR EL DOM
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('groomDate').value = offsetDateISO(2);
  document.getElementById('consultDate').value = offsetDateISO(1);
  document.getElementById('travelDate').value = offsetDateISO(14);

  setupHeaderAndMobileNav();

  // Botones directos hacia pestañas del reservador
  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingTab(btn.dataset.openBooking, true));
  });

  document.querySelectorAll('.booking-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => openBookingTab(tabBtn.dataset.tab, false));
  });

  // Filtros de servicios
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.className = 'filter-btn px-3 py-2 sm:py-1.5 rounded-lg text-xs font-medium bg-[var(--card)] border border-[var(--border)] hover:border-emerald-500 transition';
      });
      btn.className = 'filter-btn px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white transition';
      renderServices(btn.dataset.filter);
    });
  });

  // Inputs del reservador
  document.querySelectorAll('#reservador input, #reservador select, #reservador textarea').forEach((el) => {
    el.addEventListener('input', updateBookingSummary);
    el.addEventListener('change', updateBookingSummary);
  });

  // Modal de confirmación
  const bookingModal = document.getElementById('bookingModal');
  document.getElementById('confirmBookingBtn').addEventListener('click', () => {
    const data = computeBookingData();
    document.getElementById('modalMessagePreview').textContent = data.waMsg;
    document.getElementById('modalWaLink').href = `https://wa.me/${CLINIC_WA}?text=${encodeURIComponent(data.waMsg)}`;
    bookingModal.showModal();
  });
  document.getElementById('closeModalBtn').addEventListener('click', () => bookingModal.close());
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.close();
  });

  function transferBookingToSim() {
    const data = computeBookingData();
    document.getElementById('simOwner').value = document.getElementById('ownerName').value.trim() || 'Carolina Gómez';
    document.getElementById('simPet').value = document.getElementById('petName').value.trim() || 'Rocky';
    document.getElementById('simFlow').value = data.simFlow;
    document.getElementById('simTicket').value = data.price;
    if (bookingModal.open) bookingModal.close();
    document.getElementById('simulador-wa').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => runFullSimulation(), 350);
  }

  document.getElementById('sendToSimBtn').addEventListener('click', transferBookingToSim);
  document.getElementById('modalJumpSimBtn').addEventListener('click', transferBookingToSim);

  // Controles del simulador WhatsApp
  document.querySelectorAll('.sim-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applySimPreset(
        btn.dataset.presetOwner,
        btn.dataset.presetPet,
        btn.dataset.presetFlow,
        Number(btn.dataset.presetTicket)
      );
    });
  });

  document.querySelectorAll('.sim-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => triggerSingleStep(Number(btn.dataset.singleStep)));
  });

  document.getElementById('runSimBtn').addEventListener('click', runFullSimulation);
  document.getElementById('resetSimBtn').addEventListener('click', () => resetSimulation(true));

  // ROI
  document.getElementById('roiClients').addEventListener('input', updateROI);
  document.getElementById('roiRate').addEventListener('input', updateROI);

  // Barra Modo Presentación / Modo Cliente
  const toolbar = document.getElementById('demoToolbar');
  const showBtn = document.getElementById('showToolbarBtn');
  document.getElementById('hideToolbarBtn').addEventListener('click', () => {
    toolbar.classList.add('hidden');
    showBtn.classList.remove('hidden');
  });
  showBtn.addEventListener('click', () => {
    toolbar.classList.remove('hidden');
    showBtn.classList.add('hidden');
  });

  renderServices('all');
  updateBookingSummary();
  updateROI();

  setTimeout(() => {
    const steps = getSimSteps();
    document.getElementById('waChatBody').innerHTML = '';
    appendStepMessage(steps[0]);
    setTimeout(() => appendStepMessage(steps[1]), 500);
  }, 600);
});
