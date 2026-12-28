import { Calendar, Users, Trophy, Clock } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/admin/animations/index.jsx";
import StatsCard from "./StatsCard";

// --- Event Stats Component ---------------------------------------------
const EventStats = ({ stats }) => {
  const cards = [
    { label: 'Total Events', value: stats.total, icon: Calendar, iconBg: 'bg-blue-50', iconColor: 'text-blue-600', subtitle: 'All events' },
    { label: 'Scheduled', value: stats.scheduled, icon: Calendar, iconBg: 'bg-purple-50', iconColor: 'text-purple-600', subtitle: 'Upcoming' },
    { label: 'Upcoming', value: stats.upcoming, icon: Clock, iconBg: 'bg-yellow-50', iconColor: 'text-yellow-600', subtitle: 'Soon' },
    { label: 'Completed', value: stats.completed, icon: Trophy, iconBg: 'bg-gray-50', iconColor: 'text-gray-600', subtitle: 'Past events' },
    { label: 'Participants', value: stats.participants, icon: Users, iconBg: 'bg-green-50', iconColor: 'text-green-600', subtitle: 'Total registered' },
  ];

  return (
    <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((card, index) => (
        <StaggerItem key={index}>
          <StatsCard {...card} />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
};

export default EventStats;
