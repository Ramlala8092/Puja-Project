import CalendarView from "../../components/calendar/CalendarView";
import { dashboardText } from "../../data/dashboardText";

const types = ["ekadashi", "pradosh", "sankashti", "purnima", "amavasya", "festival"];

export default function HinduCalendar({ language }) {
  return <CalendarView language={language} title={dashboardText[language].calendar} types={types} />;
}
