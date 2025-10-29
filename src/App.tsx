import { useMemo, useState } from 'react'
import type { ScreenId, AppointmentState } from './types/navigation'
import BottomNav from './components/BottomNav'
import Login from './screens/Login'
import Dashboard from './screens/Dashboard'
import Specialty from './screens/Specialty'
import Professional from './screens/Professional'
import DateTime from './screens/DateTime'
import Confirmation from './screens/Confirmation'
import Success from './screens/Success'
import Notifications from './screens/Notifications'
import Telemedicine from './screens/Telemedicine'
import MyAppointments from './screens/MyAppointments'
import MyHistory from './screens/MyHistory'
import Messages from './screens/Messages'

export default function App() {
  const [active, setActive] = useState<ScreenId>('login')
  const [appointment, setAppointment] = useState<AppointmentState>({
    selectedSpecialty: '',
    selectedProfessional: { name: '', img: '' },
    selectedDate: '22 de Outubro, 2025',
    selectedTime: ''
  })

  const showBottomNav = useMemo(() => (
    ['dashboard','specialty','professional','datetime','confirmation','my-appointments','my-history','notifications','messages']
      .includes(active)
  ), [active])

  const resetAppointment = () => {
    setAppointment(a => ({ ...a, selectedSpecialty: '', selectedProfessional: { name:'', img:'' }, selectedTime: '' }))
  }

  return (
    <div className="bg-fundo-principal text-texto-principal p-0 sm:p-4 min-h-screen">
      <div className="screen-container">
        {active === 'login' && (
          <Login onEnter={()=>setActive('dashboard')} onGoRegister={()=>setActive('register')} />
        )}

        {active === 'dashboard' && (
          <Dashboard onGoSchedule={()=>setActive('specialty')} onGoTelemedicine={()=>setActive('telemedicine')} onGoNotifications={()=>setActive('notifications')} onCancelAppointment={()=>{
            // Aqui podemos limpar estado da consulta futura; por ora, apenas notifica
            alert('Consulta cancelada (mock). Em produção, chamar API e atualizar a lista.')
          }} />
        )}

        {active === 'specialty' && (
          <Specialty onBack={()=>setActive('dashboard')} onSelect={(name)=>{ setAppointment(a=>({ ...a, selectedSpecialty: name })); setActive('professional') }} />
        )}

        {active === 'professional' && (
          <Professional specialty={appointment.selectedSpecialty || 'Especialidade'} onBack={()=>setActive('specialty')} onSelect={(name, img)=>{ setAppointment(a=>({ ...a, selectedProfessional: { name, img } })); setActive('datetime') }} />
        )}

        {active === 'datetime' && (
          <DateTime professional={appointment.selectedProfessional} specialty={appointment.selectedSpecialty} selectedTime={appointment.selectedTime} onBack={()=>setActive('professional')} onSelectTime={(t)=>setAppointment(a=>({ ...a, selectedTime: t }))} onNext={()=>setActive('confirmation')} />
        )}

        {active === 'confirmation' && (
          <Confirmation professional={appointment.selectedProfessional} specialty={appointment.selectedSpecialty} date={appointment.selectedDate} time={appointment.selectedTime} onBack={()=>setActive('datetime')} onConfirm={()=>setActive('success')} />
        )}

        {active === 'success' && (
          <Success professionalName={appointment.selectedProfessional.name} dateTime={`${appointment.selectedDate} às ${appointment.selectedTime}`} onBackHome={()=>{ resetAppointment(); setActive('dashboard') }} />
        )}

        {/* my-appointments inline block removed; using MyAppointments component below */}

        {active === 'notifications' && (
          <Notifications onBack={()=>setActive('dashboard')} />
        )}

        {active === 'telemedicine' && (
          <Telemedicine onBack={()=>setActive('dashboard')} />
        )}

        {active === 'my-appointments' && (
          <MyAppointments onBack={()=>setActive('dashboard')} />
        )}
        {active === 'my-history' && (
          <MyHistory onBack={()=>setActive('dashboard')} />
        )}
        {active === 'messages' && (
          <Messages onBack={()=>setActive('dashboard')} />
        )}

        {showBottomNav && (
          <BottomNav active={active} onNavigate={(screen)=>{ if(screen==='dashboard') resetAppointment(); setActive(screen) }} />
        )}
      </div>
    </div>
  )
}

function ArrowLeftIcon() { return <></> }
function BrainIcon() { return <></> }


