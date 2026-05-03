export interface BookingData {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}

export function bookingEmailHtml(data: BookingData): string {
  const formattedDate = new Date(data.date).toLocaleDateString("el-GR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html lang="el">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #FAF5ED; margin: 0; padding: 20px; }
    .container { max-width: 560px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    .header { background: #2C1810; padding: 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 24px; letter-spacing: 1px; }
    .header p { color: #CA8A04; margin: 4px 0 0; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; }
    .body { padding: 32px; }
    .row { display: flex; border-bottom: 1px solid #EDE0CC; padding: 12px 0; }
    .row:last-child { border-bottom: none; }
    .label { color: #7A5C4A; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; width: 130px; shrink: 0; padding-top: 2px; }
    .value { color: #2C1810; font-size: 15px; font-weight: 600; flex: 1; }
    .footer { background: #EDE0CC; padding: 20px 32px; text-align: center; font-size: 12px; color: #7A5C4A; }
    .cta { background: #C2622A; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Νέα Κράτηση 🧿</h1>
      <p>Οι Μερακλήδες · Αργοστόλι</p>
    </div>
    <div class="body">
      <div class="row">
        <span class="label">Όνομα</span>
        <span class="value">${data.name}</span>
      </div>
      <div class="row">
        <span class="label">Τηλέφωνο</span>
        <span class="value">${data.phone}</span>
      </div>
      ${data.email ? `<div class="row"><span class="label">Email</span><span class="value">${data.email}</span></div>` : ""}
      <div class="row">
        <span class="label">Ημερομηνία</span>
        <span class="value">${formattedDate}</span>
      </div>
      <div class="row">
        <span class="label">Ώρα</span>
        <span class="value">${data.time}</span>
      </div>
      <div class="row">
        <span class="label">Άτομα</span>
        <span class="value">${data.guests}</span>
      </div>
      ${data.notes ? `<div class="row"><span class="label">Σημειώσεις</span><span class="value">${data.notes}</span></div>` : ""}
    </div>
    <div class="footer">
      Κράτηση από <span class="cta">themeraklides.gr</span> (demo)
    </div>
  </div>
</body>
</html>`;
}

export function confirmationEmailHtml(data: BookingData): string {
  const formattedDate = new Date(data.date).toLocaleDateString("el-GR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `
<!DOCTYPE html>
<html lang="el">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Georgia, serif; background: #FAF5ED; margin: 0; padding: 20px; }
    .container { max-width: 560px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    .header { background: #2C1810; padding: 32px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 22px; }
    .header p { color: #CA8A04; margin: 6px 0 0; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; }
    .body { padding: 32px; color: #2C1810; line-height: 1.7; }
    .summary { background: #FAF5ED; border-radius: 8px; padding: 16px; margin: 20px 0; }
    .summary p { margin: 4px 0; font-size: 14px; color: #7A5C4A; }
    .summary strong { color: #2C1810; }
    .footer { text-align: center; padding: 20px 32px; font-size: 12px; color: #7A5C4A; border-top: 1px solid #EDE0CC; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Η κράτησή σας ελήφθη! 🎉</h1>
      <p>Οι Μερακλήδες · Αργοστόλι</p>
    </div>
    <div class="body">
      <p>Αγαπητέ/ή <strong>${data.name}</strong>,</p>
      <p>Σας ευχαριστούμε για την κράτησή σας! Θα επικοινωνήσουμε μαζί σας σύντομα για επιβεβαίωση.</p>
      <div class="summary">
        <p>📅 <strong>${formattedDate}</strong></p>
        <p>🕐 <strong>${data.time}</strong></p>
        <p>👥 <strong>${data.guests} άτομα</strong></p>
      </div>
      <p>Για αλλαγές ή ακύρωση, καλέστε μας: <strong>26710 800002</strong></p>
      <p>Σας περιμένουμε στο Λιθόστρωτο! 🧿🍷</p>
    </div>
    <div class="footer">
      Ανδριτσένη 281, 28100 Αργοστόλι · Κεφαλονιά
    </div>
  </div>
</body>
</html>`;
}
