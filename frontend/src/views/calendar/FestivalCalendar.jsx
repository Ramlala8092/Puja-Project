import CalendarView from "../../components/calendar/CalendarView";
import { dashboardText } from "../../data/dashboardText";

const types = ["festival"];

export default function FestivalCalendar({ language }) {
  return <CalendarView language={language} title={dashboardText[language].festivalCalendar} types={types} />;
}
