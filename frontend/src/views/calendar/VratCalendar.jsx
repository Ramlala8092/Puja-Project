import CalendarView from "../../components/calendar/CalendarView";
import { dashboardText } from "../../data/dashboardText";

const types = ["ekadashi", "pradosh", "sankashti", "purnima", "amavasya"];

export default function VratCalendar({ language }) {
  return <CalendarView language={language} title={dashboardText[language].vrat} types={types} />;
}
