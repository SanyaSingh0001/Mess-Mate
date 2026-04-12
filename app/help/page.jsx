import React from 'react';

/* ─── Inline SVG icons (no external dependency) ─────────────────── */
function IconPhone() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}

function IconMail() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

function IconUsers() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  )
}

function IconChefHat() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 13.87A4 4 0 017.41 6a5.11 5.11 0 0111 0A4 4 0 0118 13.87V21H6z"/>
      <line x1="6" y1="17" x2="18" y2="17"/>
    </svg>
  )
}

function IconShield() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  )
}

function IconMessageSquare() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    </svg>
  )
}

/* ─── Page ───────────────────────────────────────────────────────── */
const contacts = [
  {
    role: "Warden (Boys Hostel)",
    name: "Prof. Rajesh Verma",
    phone: "+91 98765 43210",
    email: "warden.boys@campus.edu",
  },
  {
    role: "Warden (Girls Hostel)",
    name: "Dr. Anjali Singh",
    phone: "+91 98765 43211",
    email: "warden.girls@campus.edu",
  },
  {
    role: "Mess Management Authority",
    name: "Campus Dining Services",
    phone: "+91 98765 43220",
    email: "mess.help@campus.edu",
  }
]

const HelpSection = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-green-600 uppercase tracking-wide">Help & Support</h2>
          <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Connecting our <span className="text-green-600">Community.</span>
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            MessMate acts as a digital bridge between students, mess authorities, and administration to ensure transparency and health.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left: The Bridge Concept */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-800">Our Role as a Bridge</h3>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-xl text-green-700">
                <IconUsers />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">For Students</h4>
                <p className="text-gray-600">Provide real-time feedback on food quality, track nutritional intake, and skip meals instantly to reduce waste.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-xl text-green-700">
                <IconChefHat />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">For Mess Authorities</h4>
                <p className="text-gray-600">Receive accurate meal counts to optimize cooking, reducing food waste by up to 30% through predictive data.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-xl text-green-700">
                <IconShield />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">For Wardens & Admin</h4>
                <p className="text-gray-600">Full transparency over mess operations, hygiene reports, and student satisfaction metrics in one dashboard.</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Directory */}
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Emergency & Support Contacts</h3>
            <div className="space-y-6">
              {contacts.map((contact, index) => (
                <div key={index} className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-xs font-bold text-green-600 uppercase">{contact.role}</span>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{contact.name}</h4>
                  <div className="space-y-2">
                    <a href={`tel:${contact.phone}`} className="flex items-center text-gray-600 hover:text-green-700 transition-colors">
                      <span className="mr-2"><IconPhone /></span>{contact.phone}
                    </a>
                    <a href={`mailto:${contact.email}`} className="flex items-center text-gray-600 hover:text-green-700 transition-colors">
                      <span className="mr-2"><IconMail /></span>{contact.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-green-700 rounded-2xl text-white flex items-center justify-between">
              <div>
                <p className="font-bold text-lg">Still need help?</p>
                <p className="text-green-100 text-sm">Our technical support is 24/7</p>
              </div>
              <button className="bg-white text-green-700 px-4 py-2 rounded-xl font-bold hover:bg-green-50 transition-colors flex items-center gap-2">
                <IconMessageSquare /> Chat Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HelpSection
