import CalendarView from "../../components/calendar/CalendarView";
import { dashboardText } from "../../data/dashboardText";

const types = ["ekadashi"];

export default function EkadashiCalendar({ language }) {
  return <CalendarView language={language} title={dashboardText[language].ekadashiCalendar} types={types} />;
}
