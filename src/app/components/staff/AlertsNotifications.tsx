import {
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Bell,
  Clock,
  Eye
} from 'lucide-react';

import {
  useEffect,
  useState
} from 'react';

import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc
} from 'firebase/firestore';

import { db }
from '../../firebase/firebase';



const getSeverityConfig = (severity: string) => {
  switch (severity) {
    case 'critical':
      return {
        icon: AlertTriangle,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        iconColor: 'text-red-600',
        iconBg: 'bg-red-100',
        textColor: 'text-red-800',
        badge: 'bg-red-100 text-red-700'
      };
    case 'warning':
      return {
        icon: AlertCircle,
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        iconColor: 'text-orange-600',
        iconBg: 'bg-orange-100',
        textColor: 'text-orange-800',
        badge: 'bg-orange-100 text-orange-700'
      };
    default:
      return {
        icon: CheckCircle,
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        iconColor: 'text-orange-600',
        iconBg: 'bg-orange-100',
        textColor: 'text-orange-800',
        badge: 'bg-orange-100 text-orange-700'
      };
  }
};

export function AlertsNotifications() {
  
  const [alerts, setAlerts] = useState<any[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<any | null>(null);
  useEffect(() => {

  const q = query(

    collection(db, "alerts"),

    orderBy(
      "createdAt",
      "desc"
    )

  );

  const unsubscribe =
    onSnapshot(q, (snapshot) => {

      const data =
        snapshot.docs.map((doc) => ({

          id: doc.id,

          ...doc.data()

        }));

      setAlerts(data);

    });

  return () => unsubscribe();

}, []);

const threeHoursAgo =

  Date.now() -

  3 * 60 * 60 * 1000;

// ========================================
// REALTIME ACTIVE ALERTS
// ONLY LAST 3 HOURS
// ========================================

const activeAlerts =

  alerts.filter((alert) =>

    alert.createdAt >=
    threeHoursAgo

  );

// ========================================
// HISTORY ALERTS
// OLDER THAN 3 HOURS
// ========================================

const historyAlerts =

  alerts.filter((alert) =>

    alert.createdAt <
    threeHoursAgo

  );

// ========================================
// RESOLVED
// ========================================

const resolvedAlerts =

  alerts.filter(

    (a) =>

      a.status ===
      "resolved"

  );
  const handleResolve = async (alertId: string) => {
    try {

      await updateDoc(doc(db, "alerts", alertId), {
        status: "resolved"
      });

      setSelectedAlert(null);

    } catch (error) {

      console.error("Resolve failed:", error);

    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Alerts & Notifications</h2>
        <p className="text-gray-500">Weather alerts based on threshold monitoring</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Critical Alerts</span>
          </div>
          <p className="text-3xl font-bold text-red-600">

  {

    alerts.filter(

      (a) =>

        a.severity ===
        "Critical"

    ).length

  }

</p>
          <p className="text-xs text-gray-500 mt-1">Active critical warnings</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-orange-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Warning Alerts</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">
            {alerts.filter((a) => a.severity === "Warning").length }</p>
          <p className="text-xs text-gray-500 mt-1">Requires attention</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-orange-100 p-2 rounded-lg">
              <CheckCircle className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-gray-600">Resolved Today</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">

  {resolvedAlerts.length}

</p>
          <p className="text-xs text-gray-500 mt-1">Issues resolved</p>
        </div>
      </div>

      {/* Active Alerts */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-gray-700" />
          <h3 className="text-lg font-semibold text-gray-800">Active Alerts</h3>
          <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
            {activeAlerts.length}
          </span>
        </div>

        <div className="space-y-3">
          {activeAlerts.map((alert) => {
            const config = getSeverityConfig(alert.severity);
            const Icon = config.icon;

            return (
              <div
                key={alert.id}
                className={`${config.bgColor} border ${config.borderColor} rounded-xl p-5`}
              >
                <div className="flex items-start gap-4">
                  <div className={`${config.iconBg} p-3 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${config.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className={`font-semibold ${config.textColor}`}>{alert.title}</h4>
                      <span className={`px-3 py-1 ${config.badge} rounded-full text-xs font-medium uppercase`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className={`text-sm ${config.textColor} mb-3`}>{alert.message}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{
                          alert.timestamp ||

                          new Date(
                            alert.createdAt
                          ).toLocaleString()
                        }</span>
                      </div>
                      <span className="px-2 py-1 bg-white rounded text-xs font-medium">
                        {alert.zone}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alert History */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Alert History</h3>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Severity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alert</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Zone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">

  {historyAlerts.map((alert) => (

    <tr key={alert.id}>

      <td className="px-6 py-4">

        <span className={`px-3 py-1 rounded-full text-xs font-medium

          ${alert.severity === "Critical"

            ? "bg-red-100 text-red-700"

            : alert.severity === "Warning"

            ? "bg-orange-100 text-orange-700"

            : "bg-green-100 text-green-700"}

        `}>

          {alert.severity}

        </span>

      </td>

      <td className="px-6 py-4">

        <div>

          <p className="font-medium text-gray-800">

            {alert.title}

          </p>

          <p className="text-sm text-gray-500">

            {alert.description}

          </p>

        </div>

      </td>

      <td className="px-6 py-4 text-sm text-gray-700">

        {alert.zone}

      </td>

      <td className="px-6 py-4 text-sm text-gray-700">

        {

          alert.timestamp ||

          new Date(
            alert.createdAt
          ).toLocaleString()

        }

      </td>

      <td className="px-6 py-4">

        <span className={`px-3 py-1 rounded-full text-xs font-medium

          ${alert.status === "resolved"

            ? "bg-green-100 text-green-700"

            : "bg-orange-100 text-orange-700"}

        `}>

          {

            alert.status ||

            "Active"

          }

        </span>

      </td>

      <td className="px-6 py-4">
      <button
        onClick={() => setSelectedAlert(alert)}
        className="
          flex items-center gap-2
          px-4 py-2
          rounded-xl
          border border-blue-300
          text-blue-600
          hover:bg-blue-50
          hover:border-blue-400
          transition-all
          text-sm
          font-medium
        "
      >
        <Eye size={16} />
        View
      </button>
      </td>

    </tr>

  ))}

</tbody>
            </table>
          </div>
        </div>
      </div>

          {/* Alert Details Modal */}

          {selectedAlert && (

            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">

                  <div className="flex items-center gap-3">

                    <div className="bg-red-100 p-2 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>

                    <h3 className="text-xl font-semibold text-gray-800">
                      Alert Details
                    </h3>

                  </div>

                  <button
                    onClick={() => setSelectedAlert(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>

                </div>

                {/* Body */}
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">

                  {/* LEFT */}
                  <div className="space-y-5">

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Alert Type</p>
                      <p className="font-semibold text-red-600">
                        {selectedAlert.title}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Zone</p>
                      <p className="font-medium text-gray-800">
                        {selectedAlert.zone}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Severity</p>

                      <span className={`
                        px-3 py-1 rounded-full text-xs font-medium

                        ${selectedAlert.severity === "Critical"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"}
                      `}>
                        {selectedAlert.severity}
                      </span>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-1">Triggered At</p>

                      <p className="text-gray-700">
                        {
                          selectedAlert.timestamp ||

                          new Date(
                            selectedAlert.createdAt
                          ).toLocaleString()
                        }
                      </p>
                    </div>

                  </div>

                  {/* RIGHT */}
                  <div>

                    <p className="text-sm text-gray-500 mb-2">
                      Description
                    </p>

                    <p className="text-gray-700 leading-relaxed mb-6">
                      {selectedAlert.description}
                    </p>

                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">

                      <h4 className="font-medium text-blue-800 mb-3">
                        Suggested Actions
                      </h4>

                    <ul className="space-y-2 text-sm text-blue-700">

                      {

                        selectedAlert.title?.toLowerCase().includes("temperature") ? (

                          <>

                            <li>• Check cooling system</li>

                            <li>• Inspect habitat ventilation</li>

                            <li>• Monitor temperature trend</li>

                          </>

                        ) :

                        selectedAlert.title?.toLowerCase().includes("humidity") ? (

                          <>

                            <li>• Check humidity sensors</li>

                            <li>• Inspect water supply system</li>

                            <li>• Monitor enclosure moisture level</li>

                          </>

                        ) :

                        selectedAlert.title?.toLowerCase().includes("gas") ? (

                          <>

                            <li>• Inspect gas detection sensors</li>

                            <li>• Check habitat air circulation</li>

                            <li>• Ensure animal safety protocols</li>

                          </>

                        ) :

                        selectedAlert.title?.toLowerCase().includes("rain") ? (

                          <>

                            <li>• Inspect outdoor drainage system</li>

                            <li>• Monitor rainfall intensity</li>

                            <li>• Ensure habitat shelter protection</li>

                          </>

                        ) :

                        (

                          <>

                            <li>• Monitor habitat conditions</li>

                            <li>• Inspect connected sensors</li>

                            <li>• Follow safety procedures</li>

                          </>

                        )

                      }

                    </ul>

                    </div>

                  </div>

                </div>

                {/* Footer */}
                <div className="px-6 py-5 border-t border-gray-100 flex items-center justify-end gap-3">

                  <button
                    onClick={() => setSelectedAlert(null)}
                    className="px-5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
                  >
                    Close
                  </button>

                  {

                    selectedAlert.status !== "resolved" && (

                      <button
                        onClick={() => handleResolve(selectedAlert.id)}
                        className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
                      >
                        Resolve Alert
                      </button>

                    )

                  }

                </div>

              </div>

            </div>

          )}

      {/* Alert Configuration Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
        <h4 className="font-semibold text-blue-800 mb-2">Alert Thresholds</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-700">
          <div>
            <p className="font-medium">Temperature</p>
            <p className="text-xs mt-1">Critical: &lt;20°C or &gt;35°C</p>
            <p className="text-xs">Warning: 20-22°C or 33-35°C</p>
          </div>
          <div>
            <p className="font-medium">Humidity</p>
            <p className="text-xs mt-1">Critical: &lt;30% or &gt;80%</p>
            <p className="text-xs">Warning: 30-40% or 70-80%</p>
          </div>
          <div>
            <p className="font-medium">Rainfall</p>
            <p className="text-xs mt-1">Critical: &gt;5mm/hour</p>
            <p className="text-xs">Warning: 3-5mm/hour</p>
          </div>
        </div>
      </div>
    </div>
  );
}
