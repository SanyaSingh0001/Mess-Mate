// Static page — shows mess rules
// No API needed, just display content

export default function GuidelinesPage() {
  const guidelines = [
    {
      icon: "🕐",
      title: "Meal Timings",
      points: [
        "Breakfast: 7:00 AM – 9:00 AM",
        "Lunch: 12:00 PM – 2:00 PM",
        "Dinner: 7:00 PM – 9:00 PM",
        "Entry not allowed after closing time"
      ]
    },
    {
      icon: "🧹",
      title: "Hygiene & Cleanliness",
      points: [
        "Wash hands before and after meals",
        "Do not waste food — take only what you eat",
        "Return plates and utensils to the designated area",
        "Keep your table clean after eating"
      ]
    },
    {
      icon: "🚫",
      title: "Prohibited Actions",
      points: [
        "No outside food allowed in the mess hall",
        "No loud music or disturbance during meals",
        "No carrying utensils or plates outside",
        "No littering in or around the mess"
      ]
    },
    {
      icon: "📱",
      title: "Skip Meal Policy",
      points: [
        "Inform at least 3 hours before meal time",
        "Use the Skip Meal feature on this app",
        "Once marked, cannot be changed after cutoff",
        "This helps reduce daily food wastage"
      ]
    },
    {
      icon: "📣",
      title: "Complaint Policy",
      points: [
        "Raise issues through the app only",
        "Describe the problem clearly and honestly",
        "Complaints are reviewed within 24 hours",
        "Repeated false complaints may lead to action"
      ]
    }
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Community Guidelines
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Please follow these rules for a better mess experience
      </p>

      <div className="space-y-4">
        {guidelines.map((section) => (
          <div
            key={section.title}
            className="bg-white border-2 border-gray-100 rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{section.icon}</span>
              <h2 className="font-semibold text-gray-800">{section.title}</h2>
            </div>
            <div className="space-y-1.5">
              {section.points.map((point, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-orange-400 mt-0.5">•</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}