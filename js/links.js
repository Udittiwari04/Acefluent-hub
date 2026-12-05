/* AceFluent business hub: every link lives here.
   To add or change a tool, edit this file and push. Leave url "" if the link is not known yet:
   the card shows "Add link" and anyone can set it in their own browser until it is filled in here. */
window.HUB = {
  groups: [
    {
      id: "product", title: "Product",
      links: [
        { id: "app", name: "AceFluent app", desc: "The live platform students and colleges use", url: "https://app.acefluentai.com" },
        { id: "site", name: "AceFluent website", desc: "Public website", url: "https://acefluentai.com" },
        { id: "calc", name: "Cost and pricing calculator", desc: "Our cost per student, break-even, college prices", url: "https://acefluentcalculator1.onrender.com/" },
        { id: "calcCollege", name: "College price view", desc: "Calculator view to show colleges (no internal costs on screen)", url: "https://acefluentcalculator1.onrender.com/#college" }
      ]
    },
    {
      id: "sales", title: "Sales and marketing",
      links: [
        { id: "cal", name: "Cal.com bookings", desc: "Upcoming college demos and meetings", url: "https://app.cal.com/bookings/upcoming" },
        { id: "leads", name: "College leads sheet", desc: "Excel or Google Sheet of colleges we are talking to", url: "" },
        { id: "deck", name: "Sales deck", desc: "Pitch deck for colleges", url: "" },
        { id: "linkedin", name: "LinkedIn page", desc: "Company page", url: "" },
        { id: "instagram", name: "Instagram", desc: "Company account", url: "" }
      ]
    },
    {
      id: "team", title: "Team and planning",
      links: [
        { id: "trello", name: "Trello board", desc: "AceFluent task tracker", url: "https://trello.com/b/w996e0AK/acefluent-task-tracker" },
        { id: "drive", name: "Google Drive", desc: "Shared company folder", url: "https://drive.google.com/drive/folders/1ZaR3DYBleIfe75ie5A1K3npSBplA9vUZ?usp=sharing" },
        { id: "mail", name: "Gmail", desc: "Company email", url: "https://mail.google.com" },
        { id: "meet", name: "Google Meet", desc: "Team calls", url: "https://meet.google.com" },
        { id: "calendar", name: "Google Calendar", desc: "Team calendar", url: "https://calendar.google.com" }
      ]
    },
    {
      id: "finance", title: "Finance and compliance",
      links: [
        { id: "budget", name: "Budget and expenses sheet", desc: "Monthly spend, stipends, bills", url: "" },
        { id: "invoices", name: "Invoices sheet", desc: "College invoices and payments", url: "" },
        { id: "gst", name: "GST portal", desc: "Returns and GST filing", url: "https://www.gst.gov.in" },
        { id: "itax", name: "Income tax portal", desc: "Company income tax", url: "https://www.incometax.gov.in" },
        { id: "mca", name: "MCA portal", desc: "Company filings (ROC)", url: "https://www.mca.gov.in" }
      ]
    },
    {
      id: "eng", title: "Engineering and cloud",
      links: [
        { id: "github", name: "GitHub: AceFluent", desc: "Main code repository", url: "https://github.com/AceFluent/AceFluent" },
        { id: "githubCalc", name: "GitHub: calculator", desc: "Calculator repository", url: "https://github.com/Udittiwari04/AcefluentCalculator" },
        { id: "aws", name: "AWS console (Mumbai)", desc: "Servers, database, queues", url: "https://ap-south-1.console.aws.amazon.com/console/home?region=ap-south-1" },
        { id: "awsBill", name: "AWS billing", desc: "Monthly cloud bill", url: "https://us-east-1.console.aws.amazon.com/billing/home" },
        { id: "assembly", name: "AssemblyAI dashboard", desc: "Speech marking usage and bill", url: "https://www.assemblyai.com/app" }
      ]
    }
  ]
};
