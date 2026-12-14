/**
 * End-to-end API smoke test.
 * Run with the server already listening: `npm run smoke`
 */
const BASE = process.env.API_BASE || "http://localhost:5000/api";

let passed = 0;
let failed = 0;
const failures = [];

async function call(method, path, { token, body } = {}) {
  const response = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let json = null;
  try {
    json = await response.json();
  } catch {
    json = null;
  }

  return { status: response.status, json };
}

function check(name, condition, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  PASS  ${name}`);
  } else {
    failed += 1;
    failures.push(`${name} ${detail}`);
    console.log(`  FAIL  ${name} ${detail}`);
  }
}

async function main() {
  console.log(`\nPujaGuide API smoke test -> ${BASE}\n`);

  const health = await call("GET", "/health");
  check("health endpoint", health.status === 200 && health.json?.success === true);

  const pujas = await call("GET", "/pujas?limit=5");
  check(
    "puja list + pagination meta",
    pujas.status === 200 && Array.isArray(pujas.json?.data) && pujas.json?.meta?.total >= 12,
    `total=${pujas.json?.meta?.total}`,
  );

  const search = await call("GET", "/pujas?search=lakshmi");
  check("puja search filter", search.status === 200 && search.json.data.length >= 1);

  const puja = await call("GET", "/pujas/lakshmi-puja");
  check(
    "puja detail with steps + samagri",
    puja.status === 200 &&
      puja.json.data.steps.length >= 5 &&
      puja.json.data.samagri.length >= 5,
    `steps=${puja.json?.data?.steps?.length}`,
  );

  const missingPuja = await call("GET", "/pujas/does-not-exist");
  check("unknown puja returns 404", missingPuja.status === 404);

  const panchang = await call("GET", "/panchang?date=2026-03-19&city=varanasi");
  const pc = panchang.json?.data;
  check(
    "panchang computed for 2026-03-19",
    panchang.status === 200 &&
      pc?.tithi?.name?.en === "Amavasya" &&
      pc?.sun?.sunrise?.key === "06:03" &&
      pc?.lagna?.atSunrise?.rashi?.en === "Meen",
    `tithi=${pc?.tithi?.name?.en} sunrise=${pc?.sun?.sunrise?.key}`,
  );

  check(
    "panchang festival rule (Chaitra Navratri)",
    pc?.festivals?.some((f) => f.slug === "chaitra-navratri"),
  );

  const month = await call("GET", "/panchang/month/2026-03?city=varanasi");
  check(
    "panchang month grid",
    month.status === 200 && month.json.data.days.length === 31,
    `days=${month.json?.data?.days?.length}`,
  );

  const invalidDate = await call("GET", "/panchang/19-03-2026");
  check("invalid date rejected", invalidDate.status === 400);

  const calendar = await call("GET", "/calendar?month=2026-11&city=varanasi");
  check(
    "calendar month + Diwali on 8 Nov 2026",
    calendar.status === 200 &&
      calendar.json.data.days.some(
        (day) => day.date === "2026-11-08" && day.festivals.some((f) => f.slug === "diwali"),
      ),
  );

  const upcoming = await call("GET", "/festivals/upcoming?days=45&start=2026-03-01&city=varanasi");
  check(
    "upcoming festivals",
    upcoming.status === 200 && upcoming.json.data.length >= 2,
    `count=${upcoming.json?.data?.length}`,
  );

  const festivalDetail = await call("GET", "/festivals/diwali?city=varanasi");
  check(
    "festival detail with next date",
    festivalDetail.status === 200 && festivalDetail.json.data.nextDate?.date?.endsWith("-11-08"),
    `next=${festivalDetail.json?.data?.nextDate?.date}`,
  );

  const rashifal = await call("GET", "/rashifal");
  check("rashifal list (12 signs)", rashifal.status === 200 && rashifal.json.data.length === 12);
  check(
    "rashifal carries a disclaimer",
    Boolean(rashifal.json.data[0]?.disclaimer?.en),
  );

  const sign = await call("GET", "/rashifal/mesh");
  check("rashifal single sign", sign.status === 200 && sign.json.data.sign === "mesh");

  const badSign = await call("GET", "/rashifal/dragon");
  check("invalid sign rejected", badSign.status === 400);

  // ------------------------------- auth flow -------------------------------
  const email = `smoke-${Date.now()}@example.com`;
  const register = await call("POST", "/auth/register", {
    body: { name: "Smoke Tester", email, password: "Test@12345", language: "hi" },
  });
  check(
    "register returns token + user",
    register.status === 201 && register.json.data.token && register.json.data.user.email === email,
  );
  check("password never returned", !("password" in (register.json.data.user || {})));

  const weakPassword = await call("POST", "/auth/register", {
    body: { name: "Weak", email: `weak-${Date.now()}@example.com`, password: "123" },
  });
  check("weak password rejected", weakPassword.status === 422);

  const login = await call("POST", "/auth/login", {
    body: { email, password: "Test@12345" },
  });
  check("login works", login.status === 200 && Boolean(login.json.data.token));
  const token = login.json.data.token;

  const wrongPassword = await call("POST", "/auth/login", {
    body: { email, password: "Wrong@12345" },
  });
  check("wrong password rejected", wrongPassword.status === 401);

  const profile = await call("GET", "/users/profile", { token });
  check("profile requires token and returns user", profile.status === 200 && profile.json.data.user.email === email);

  const noToken = await call("GET", "/users/profile");
  check("profile without token rejected", noToken.status === 401);

  const updateProfile = await call("PUT", "/users/profile", {
    token,
    body: { language: "en", zodiacSign: "singh", cityId: "patna" },
  });
  check(
    "profile update (language, sign, city)",
    updateProfile.status === 200 &&
      updateProfile.json.data.user.language === "en" &&
      updateProfile.json.data.user.location.cityId === "patna",
  );

  const dashboard = await call("GET", "/dashboard?date=2026-03-19&city=varanasi", { token });
  check(
    "dashboard payload",
    dashboard.status === 200 &&
      dashboard.json.data.panchang.tithi.name.en === "Amavasya" &&
      dashboard.json.data.week.length === 7 &&
      dashboard.json.data.rashifal?.sign === "singh",
    `week=${dashboard.json?.data?.week?.length}`,
  );

  // ------------------------------- progress --------------------------------
  const progress = await call("POST", "/progress", {
    token,
    body: { pujaId: "ganesh-puja", completedSteps: [0, 1], currentStep: 2 },
  });
  check(
    "progress created with percent",
    progress.status === 201 && progress.json.data.percent > 0,
    `percent=${progress.json?.data?.percent}`,
  );

  const progressId = progress.json.data.id;
  const toggle = await call("POST", "/progress/ganesh-puja/toggle", {
    token,
    body: { stepIndex: 2 },
  });
  check("toggle step", toggle.status === 200 && toggle.json.data.completedSteps.includes(2));

  const progressList = await call("GET", "/progress", { token });
  check("progress list", progressList.status === 200 && progressList.json.data.length === 1);

  const progressUpdate = await call("PUT", `/progress/${progressId}`, {
    token,
    body: { completedSteps: [0], notes: "Started today" },
  });
  check("progress update", progressUpdate.status === 200 && progressUpdate.json.data.percent < 100);

  const favorite = await call("POST", "/favorites", { token, body: { pujaId: "shiv-puja" } });
  check("add favourite", favorite.status === 201);

  const favorites = await call("GET", "/favorites", { token });
  check("list favourites", favorites.status === 200 && favorites.json.data.length === 1);

  const removeFavorite = await call("DELETE", "/favorites/shiv-puja", { token });
  check("remove favourite", removeFavorite.status === 200);

  // -------------------------------- kundli ---------------------------------
  const kundli = await call("POST", "/kundli/generate", {
    token,
    body: { name: "Smoke", date: "1995-08-15", time: "06:30", cityId: "varanasi" },
  });
  check(
    "kundli generated with lagna/rashi/nakshatra",
    kundli.status === 201 &&
      Boolean(kundli.json.data.result.lagna.name.en) &&
      Boolean(kundli.json.data.result.nakshatra.name.en) &&
      kundli.json.data.result.planets.length === 9,
    `planets=${kundli.json?.data?.result?.planets?.length}`,
  );
  check(
    "kundli marks external-service requirements",
    kundli.json.data.requiresExternalService === true,
  );

  // -------------------------------- admin ----------------------------------
  const adminLogin = await call("POST", "/auth/login", {
    body: { email: "admin@pujaguide.app", password: "Admin@12345" },
  });
  check("admin login", adminLogin.status === 200 && adminLogin.json.data.user.role === "admin");
  const adminToken = adminLogin.json.data.token;

  const adminDashboard = await call("GET", "/admin/dashboard", { token: adminToken });
  check(
    "admin dashboard counts",
    adminDashboard.status === 200 &&
      adminDashboard.json.data.users.total >= 3 &&
      adminDashboard.json.data.content.pujas.total >= 12,
    `users=${adminDashboard.json?.data?.users?.total}`,
  );

  const adminUsers = await call("GET", "/admin/users?limit=5", { token: adminToken });
  check("admin users list", adminUsers.status === 200 && adminUsers.json.data.length >= 1);

  const forbidden = await call("GET", "/admin/dashboard", { token });
  check("normal user blocked from admin API (403)", forbidden.status === 403);

  const anonymous = await call("GET", "/admin/dashboard");
  check("anonymous blocked from admin API (401)", anonymous.status === 401);

  const cacheInfo = await call("GET", "/admin/panchang-cache", { token: adminToken });
  check("admin panchang cache info", cacheInfo.status === 200);

  const createEvent = await call("POST", "/admin/events", {
    token: adminToken,
    body: {
      title: { en: "Smoke Event", hi: "स्मोक कार्यक्रम" },
      date: "2026-04-01T10:00:00.000Z",
      type: "satsang",
    },
  });
  check("admin creates calendar event", createEvent.status === 201);

  if (createEvent.status === 201) {
    const del = await call("DELETE", `/admin/events/${createEvent.json.data._id}`, {
      token: adminToken,
    });
    check("admin deletes calendar event", del.status === 200);
  }

  // ------------------------------ error shapes ------------------------------
  const notFound = await call("GET", "/does-not-exist");
  check(
    "unknown route returns JSON 404",
    notFound.status === 404 && notFound.json?.success === false,
  );

  console.log(`\nResult: ${passed} passed, ${failed} failed`);
  if (failed) {
    console.log("Failures:");
    failures.forEach((item) => console.log(` - ${item}`));
    process.exit(1);
  }
}

main().catch((error) => {
  console.error("Smoke test crashed:", error);
  process.exit(1);
});
