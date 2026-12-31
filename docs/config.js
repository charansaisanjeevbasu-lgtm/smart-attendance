export const config = {
  "id": "attend",
  "name": "Smart Attendance",
  "accent": "#68dddf",
  "description": "Maintain a local attendance register with status tracking and duplicate checks.",
  "listTitle": "Attendance register",
  "action": "Mark attendance",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Student name"
    },
    {
      "key": "session",
      "label": "Session"
    },
    {
      "key": "status",
      "label": "Status",
      "options": [
        "Present",
        "Late",
        "Absent"
      ]
    }
  ],
  "seed": [
    {
      "name": "Sample student A",
      "session": "Session 1",
      "status": "Present"
    },
    {
      "name": "Sample student B",
      "session": "Session 1",
      "status": "Late"
    }
  ],
  "metrics": [
    {
      "label": "Entries"
    },
    {
      "label": "Present",
      "match": [
        "status",
        "Present"
      ]
    },
    {
      "label": "Late",
      "match": [
        "status",
        "Late"
      ]
    }
  ],
  "unique": [
    "name",
    "session"
  ],
  "disclaimer": "Manual register; no facial recognition is performed"
};
