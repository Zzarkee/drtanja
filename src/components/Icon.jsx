// Eksplicitna mapa ikonica — uvozi samo ono što koristimo (manji bundle).
import {
  Stethoscope,
  TrendingUp,
  Thermometer,
  Wind,
  HeartHandshake,
  Users,
  Phone,
  ShieldPlus,
  Ear,
  Baby,
  MessagesSquare,
  Clock,
  Activity,
  Infinity,
  Circle,
} from 'lucide-react'

const map = {
  Stethoscope,
  TrendingUp,
  Thermometer,
  Wind,
  HeartHandshake,
  Users,
  Phone,
  ShieldPlus,
  Ear,
  Baby,
  MessagesSquare,
  Clock,
  Activity,
  Infinity,
}

export default function Icon({ name, ...rest }) {
  const Cmp = map[name] || Circle
  return <Cmp {...rest} />
}
