const {
  useState,
  useMemo,
  useRef
} = React;
const {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip: RechartsTooltip,
  ResponsiveContainer,
  ZAxis,
  BarChart,
  Bar,
  Legend,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area
} = window.Recharts || {};
const L = window.lucideReact || window.lucide || window.LucideReact || {};
const FallbackIcon = ({
  size = 24,
  className = ""
}) => React.createElement("svg", {
  width: size,
  height: size,
  className: className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "10"
}));
const TrendingUp = L.TrendingUp || FallbackIcon;
const Music = L.Music || FallbackIcon;
const Globe = L.Globe || FallbackIcon;
const Smartphone = L.Smartphone || FallbackIcon;
const DollarSign = L.DollarSign || FallbackIcon;
const Activity = L.Activity || FallbackIcon;
const UploadCloud = L.UploadCloud || FallbackIcon;
const FileSpreadsheet = L.FileSpreadsheet || FallbackIcon;
const X = L.X || FallbackIcon;
const Info = L.Info || FallbackIcon;
const Calendar = L.Calendar || FallbackIcon;
const ChevronRight = L.ChevronRight || FallbackIcon;
const Filter = L.Filter || FallbackIcon;
const SlidersHorizontal = L.SlidersHorizontal || FallbackIcon;
const RefreshCcw = L.RefreshCcw || FallbackIcon;
const LineChartIcon = L.LineChart || FallbackIcon;
const BarChart2 = L.BarChart2 || FallbackIcon;
const ShieldAlert = L.ShieldAlert || FallbackIcon;
const Lightbulb = L.Lightbulb || FallbackIcon;
const Maximize2 = L.Maximize2 || FallbackIcon;
const ArrowDownAZ = L.ArrowDownAZ || FallbackIcon;
const ArrowUpAZ = L.ArrowUpAZ || FallbackIcon;
const Hash = L.Hash || FallbackIcon;
const Scaling = L.Scaling || FallbackIcon;
const AlertTriangle = L.AlertTriangle || FallbackIcon;
const Layers = L.Layers || FallbackIcon;
const XCircle = L.XCircle || FallbackIcon;
const Mail = L.Mail || FallbackIcon;
const Calculator = L.Calculator || FallbackIcon;
const formatMonth = val => {
  if (!val || typeof val !== 'string') return String(val || '');
  const parts = val.split('-');
  if (parts.length !== 2) return val;
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  if (isNaN(year) || isNaN(month)) return val;
  const date = new Date(year, month - 1);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric'
  });
};
const parseCSV = text => {
  const result = [];
  let row = [];
  let inQuotes = false;
  let val = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (i + 1 < text.length && text[i + 1] === '"') {
          val += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        val += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(val.trim());
        val = '';
      } else if (char === '\n' || char === '\r') {
        row.push(val.trim());
        val = '';
        if (row.length > 1 || row[0] !== '') result.push(row);
        row = [];
        if (char === '\r' && i + 1 < text.length && text[i + 1] === '\n') i++;
      } else {
        val += char;
      }
    }
  }
  if (val || row.length > 0) {
    row.push(val.trim());
    result.push(row);
  }
  return result;
};
const TC_COUNTRY_MAP = {
  'US': 'United States',
  'IN': 'India',
  'BD': 'Bangladesh',
  'GB': 'United Kingdom',
  'CA': 'Canada',
  'AU': 'Australia',
  'DE': 'Germany',
  'FR': 'France',
  'IT': 'Italy',
  'ES': 'Spain',
  'MX': 'Mexico',
  'BR': 'Brazil',
  'AR': 'Argentina',
  'CO': 'Colombia',
  'PH': 'Philippines',
  'ID': 'Indonesia',
  'MY': 'Malaysia',
  'SG': 'Singapore',
  'TH': 'Thailand',
  'VN': 'Vietnam',
  'PK': 'Pakistan',
  'AE': 'United Arab Emirates',
  'SA': 'Saudi Arabia',
  'QA': 'Qatar',
  'OM': 'Oman',
  'KW': 'Kuwait',
  'ZA': 'South Africa',
  'NG': 'Nigeria',
  'EG': 'Egypt',
  'GH': 'Ghana'
};
const aggregateMetrics = records => {
  const platforms = {};
  const tracks = {};
  const countries = {};
  const channels = {};
  const timeline = {};
  let totalQty = 0;
  let totalRev = 0;
  records.forEach(row => {
    totalQty += row.quantity;
    totalRev += row.revenue;
    const platformType = row.channel && row.channel.includes('User') ? 'UGC' : 'Premium';
    if (!platforms[row.service]) platforms[row.service] = {
      name: row.service,
      quantity: 0,
      revenue: 0,
      type: platformType
    };
    if (!tracks[row.track]) tracks[row.track] = {
      name: row.track,
      quantity: 0,
      revenue: 0
    };
    if (!countries[row.country]) countries[row.country] = {
      name: row.country,
      quantity: 0,
      revenue: 0
    };
    if (!channels[row.channel]) channels[row.channel] = {
      name: row.channel,
      quantity: 0,
      revenue: 0
    };
    if (!timeline[row.month]) timeline[row.month] = {
      month: row.month,
      quantity: 0,
      revenue: 0
    };
    platforms[row.service].quantity += row.quantity;
    platforms[row.service].revenue += row.revenue;
    tracks[row.track].quantity += row.quantity;
    tracks[row.track].revenue += row.revenue;
    countries[row.country].quantity += row.quantity;
    countries[row.country].revenue += row.revenue;
    channels[row.channel].quantity += row.quantity;
    channels[row.channel].revenue += row.revenue;
    timeline[row.month].quantity += row.quantity;
    timeline[row.month].revenue += row.revenue;
  });
  const tracksArr = Object.values(tracks);
  let topTrack = 'N/A';
  let topViral = 'N/A';
  let maxRev = -1;
  let maxQty = -1;
  tracksArr.forEach(t => {
    if (t.revenue > maxRev) {
      maxRev = t.revenue;
      topTrack = t.name;
    }
    if (t.quantity > maxQty) {
      maxQty = t.quantity;
      topViral = t.name;
    }
  });
  return {
    totalQty,
    totalRev,
    avgYield: totalQty > 0 ? totalRev / totalQty : 0,
    topTrack,
    topViral,
    platforms: Object.values(platforms),
    tracks: tracksArr,
    countries: Object.values(countries),
    channels: Object.values(channels),
    timeline: Object.values(timeline).sort((a, b) => a.month.localeCompare(b.month))
  };
};
const PIE_COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#06b6d4', '#f43f5e', '#6366f1'];
const UGC_COLOR = '#f59e0b';
const PREMIUM_COLOR = '#6366f1';
const GRID_COLOR = '#374151';
const AXIS_COLOR = '#6b7280';
const DEFINITIONS = {
  margin: "Net revenue allocated to you after distributor commissions and percentage splits.",
  volume: "Total number of streams, uses, or downloads across all filtered data.",
  yield: "Average revenue generated per individual stream or use (Margin ÷ Volume).",
  earner: "The individual track generating the highest total Take-Home Margin.",
  viral: "The individual track generating the highest total Volume (streams/uses).",
  trend: "Chronological performance mapped linearly over the selected dates.",
  platforms: "Volume vs Margin correlation. Identifies platform conversion strength and outliers.",
  tracks: "Ranked spread of individual track metrics. Tap any bar to isolate.",
  countries: "Distribution of metrics across physical countries and territories.",
  channels: "Categorical split of acquisition channels (e.g., Premium Streams vs UGC Video)."
};
const CustomTooltip = ({
  active,
  payload,
  label
}) => {
  if (active && payload && payload.length) {
    const displayLabel = label && String(label).includes('-') ? formatMonth(label) : payload[0].payload.name || label;
    return React.createElement("div", {
      className: "bg-gray-900 border border-gray-700 p-3 rounded-lg shadow-xl z-[100] pointer-events-none"
    }, React.createElement("p", {
      className: "text-gray-200 font-bold mb-1"
    }, displayLabel), payload[0].payload.type && React.createElement("span", {
      className: `inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold mb-2 ${payload[0].payload.type === 'UGC' ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-500/20 text-indigo-400'}`
    }, payload[0].payload.type), React.createElement("p", {
      className: "text-blue-400 text-sm font-medium"
    }, "Volume: ", React.createElement("span", {
      className: "text-gray-100"
    }, payload[0].payload.quantity.toLocaleString(undefined, {
      maximumFractionDigits: 0
    }))), React.createElement("p", {
      className: "text-emerald-400 text-sm font-medium"
    }, "Margin: ", React.createElement("span", {
      className: "text-gray-100"
    }, "$", payload[0].payload.revenue.toLocaleString(undefined, {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4
    }))), React.createElement("p", {
      className: "text-[10px] text-gray-500 mt-2 flex items-center gap-1 uppercase tracking-wider font-semibold"
    }, React.createElement(Filter, {
      size: 10
    }), " Click to isolate"));
  }
  return null;
};
const TrendChart = ({
  data,
  activeMetric,
  metricColor,
  onChartClick
}) => React.createElement(ResponsiveContainer, {
  width: "100%",
  height: "100%"
}, React.createElement(AreaChart, {
  data: data,
  margin: {
    top: 10,
    right: 10,
    left: -10,
    bottom: 0
  },
  onClick: e => onChartClick('month', e)
}, React.createElement("defs", null, React.createElement("linearGradient", {
  id: "colorMetric",
  x1: "0",
  y1: "0",
  x2: "0",
  y2: "1"
}, React.createElement("stop", {
  offset: "5%",
  stopColor: metricColor,
  stopOpacity: 0.5
}), React.createElement("stop", {
  offset: "95%",
  stopColor: metricColor,
  stopOpacity: 0
}))), React.createElement(CartesianGrid, {
  strokeDasharray: "3 3",
  stroke: GRID_COLOR,
  vertical: false
}), React.createElement(XAxis, {
  dataKey: "month",
  stroke: AXIS_COLOR,
  tickFormatter: formatMonth,
  tick: {
    fontSize: 10
  },
  axisLine: false,
  tickLine: false,
  dy: 5
}), React.createElement(YAxis, {
  stroke: AXIS_COLOR,
  tick: {
    fontSize: 10
  },
  axisLine: false,
  tickLine: false
}), React.createElement(RechartsTooltip, {
  content: React.createElement(CustomTooltip, null),
  cursor: {
    stroke: '#4b5563',
    strokeWidth: 1,
    strokeDasharray: '3 3'
  }
}), React.createElement(Area, {
  type: "monotone",
  dataKey: activeMetric,
  stroke: metricColor,
  strokeWidth: 3,
  fillOpacity: 1,
  fill: "url(#colorMetric)",
  className: "hover:opacity-90 transition-opacity cursor-pointer"
})));
const PlatformScatterChart = ({
  data,
  isLogScale,
  onChartClick
}) => React.createElement(ResponsiveContainer, {
  width: "100%",
  height: "100%"
}, React.createElement(ScatterChart, {
  margin: {
    top: 10,
    right: 10,
    bottom: 10,
    left: -10
  }
}, React.createElement(CartesianGrid, {
  strokeDasharray: "3 3",
  stroke: GRID_COLOR
}), React.createElement(XAxis, {
  type: "number",
  dataKey: "quantity",
  name: "Streams",
  stroke: AXIS_COLOR,
  tick: {
    fill: AXIS_COLOR,
    fontSize: 10
  },
  axisLine: false,
  tickLine: false,
  dy: 5,
  scale: isLogScale ? 'log' : 'auto',
  domain: isLogScale ? ['dataMin', 'auto'] : ['auto', 'auto'],
  tickFormatter: v => isLogScale ? v.toLocaleString(undefined, {
    maximumFractionDigits: 0
  }) : v
}), React.createElement(YAxis, {
  type: "number",
  dataKey: "revenue",
  name: "Revenue",
  stroke: AXIS_COLOR,
  tick: {
    fill: AXIS_COLOR,
    fontSize: 10
  },
  axisLine: false,
  tickLine: false,
  scale: isLogScale ? 'log' : 'auto',
  domain: isLogScale ? ['dataMin', 'auto'] : ['auto', 'auto'],
  tickFormatter: v => isLogScale ? v.toLocaleString(undefined, {
    maximumFractionDigits: 2
  }) : v
}), React.createElement(ZAxis, {
  type: "category",
  dataKey: "name",
  name: "Platform"
}), React.createElement(RechartsTooltip, {
  cursor: {
    strokeDasharray: '3 3'
  },
  content: React.createElement(CustomTooltip, null)
}), React.createElement(Scatter, {
  data: data,
  className: "hover:opacity-80 transition-opacity cursor-pointer",
  onClick: e => onChartClick('service', e)
}, data.map(entry => React.createElement(Cell, {
  key: `cell-${entry.name}`,
  fill: entry.type === 'UGC' ? UGC_COLOR : PREMIUM_COLOR
})))));
const HorizontalBarChart = ({
  data,
  activeMetric,
  metricColor,
  onChartClick,
  drilldownKey
}) => React.createElement(ResponsiveContainer, {
  width: "100%",
  height: "100%"
}, React.createElement(BarChart, {
  data: data,
  layout: "vertical",
  margin: {
    left: 20
  },
  onClick: e => onChartClick(drilldownKey, e)
}, React.createElement(CartesianGrid, {
  strokeDasharray: "3 3",
  stroke: GRID_COLOR,
  horizontal: true,
  vertical: false
}), React.createElement(XAxis, {
  type: "number",
  stroke: AXIS_COLOR,
  axisLine: false,
  tickLine: false,
  tick: {
    fontSize: 10
  }
}), React.createElement(YAxis, {
  dataKey: "name",
  type: "category",
  stroke: AXIS_COLOR,
  width: 90,
  tick: {
    fill: '#d1d5db',
    fontSize: 10
  },
  axisLine: false,
  tickLine: false,
  interval: 0
}), React.createElement(RechartsTooltip, {
  content: React.createElement(CustomTooltip, null),
  cursor: {
    fill: '#1f2937'
  }
}), React.createElement(Bar, {
  dataKey: activeMetric,
  fill: metricColor,
  radius: [0, 4, 4, 0],
  className: "hover:opacity-80 transition-opacity cursor-pointer"
})));
const VerticalBarChart = ({
  data,
  activeMetric,
  metricColor,
  onChartClick,
  drilldownKey
}) => React.createElement(ResponsiveContainer, {
  width: "100%",
  height: "100%"
}, React.createElement(BarChart, {
  data: data,
  margin: {
    bottom: 20
  },
  onClick: e => onChartClick(drilldownKey, e)
}, React.createElement(CartesianGrid, {
  strokeDasharray: "3 3",
  stroke: GRID_COLOR,
  vertical: false
}), React.createElement(XAxis, {
  dataKey: "name",
  stroke: AXIS_COLOR,
  tick: {
    fill: AXIS_COLOR,
    fontSize: 10
  },
  angle: -45,
  textAnchor: "end",
  height: 60,
  axisLine: false,
  tickLine: false,
  dy: 5,
  interval: 0
}), React.createElement(YAxis, {
  stroke: AXIS_COLOR,
  tick: {
    fontSize: 10
  },
  axisLine: false,
  tickLine: false
}), React.createElement(RechartsTooltip, {
  content: React.createElement(CustomTooltip, null),
  cursor: {
    fill: '#1f2937'
  }
}), React.createElement(Bar, {
  dataKey: activeMetric,
  fill: metricColor,
  radius: [4, 4, 0, 0],
  className: "hover:opacity-80 transition-opacity cursor-pointer"
})));
const FunnelChart = ({
  data,
  activeMetric,
  onChartClick
}) => React.createElement(ResponsiveContainer, {
  width: "100%",
  height: "100%"
}, React.createElement(PieChart, null, React.createElement(Pie, {
  data: data,
  cx: "50%",
  cy: "50%",
  innerRadius: "50%",
  outerRadius: "80%",
  paddingAngle: 2,
  dataKey: activeMetric,
  onClick: e => onChartClick('channel', e),
  stroke: "none",
  className: "cursor-pointer"
}, data.map((entry, index) => React.createElement(Cell, {
  key: `cell-${index}`,
  fill: PIE_COLORS[index % PIE_COLORS.length],
  className: "hover:opacity-80 transition-opacity outline-none"
}))), React.createElement(RechartsTooltip, {
  content: React.createElement(CustomTooltip, null)
}), React.createElement(Legend, {
  layout: "horizontal",
  verticalAlign: "bottom",
  align: "center",
  wrapperStyle: {
    fontSize: '11px',
    color: '#9ca3af',
    paddingTop: '10px'
  }
})));
const ExpandedChartModal = ({
  chartId,
  data,
  onClose,
  onDrilldown,
  defaultMetric,
  initialLogScale,
  globalFilters = {},
  drilldownPath = []
}) => {
  const [localMetric, setLocalMetric] = useState(defaultMetric);
  const [localLogScale, setLocalLogScale] = useState(initialLogScale);
  const [limit, setLimit] = useState(25);
  const [sortOrder, setSortOrder] = useState('desc');
  const displayData = useMemo(() => {
    if (!chartId || !data) return [];
    let chartData = [];
    let showLimit = false;
    let showSort = false;
    if (chartId === 'timeline') {
      chartData = data.timeline || [];
    } else if (chartId === 'platforms') {
      chartData = data.platforms?.filter(p => p.quantity > 0 && p.revenue > 0) || [];
    } else if (chartId === 'tracks') {
      chartData = data.tracks || [];
      showLimit = true;
      showSort = true;
    } else if (chartId === 'countries') {
      chartData = data.countries || [];
      showLimit = true;
      showSort = true;
    } else if (chartId === 'channels') {
      chartData = data.channels || [];
    }
    let processed = [...chartData];
    if (showSort) {
      processed.sort((a, b) => sortOrder === 'desc' ? b[localMetric] - a[localMetric] : a[localMetric] - b[localMetric]);
    }
    if (showLimit) {
      processed = processed.slice(0, limit);
    }
    return processed;
  }, [chartId, data, localMetric, limit, sortOrder]);
  const activeContext = useMemo(() => {
    const context = [];
    if (globalFilters?.service && globalFilters.service !== 'All') context.push({
      label: 'Platform',
      val: globalFilters.service
    });
    if (globalFilters?.track && globalFilters.track !== 'All') context.push({
      label: 'Track',
      val: globalFilters.track
    });
    if (globalFilters?.country && globalFilters.country !== 'All') context.push({
      label: 'Country',
      val: globalFilters.country
    });
    if (globalFilters?.channel && globalFilters.channel !== 'All') context.push({
      label: 'Channel',
      val: globalFilters.channel
    });
    if (drilldownPath) {
      drilldownPath.forEach(step => {
        context.push({
          label: step.type,
          val: step.type === 'month' ? formatMonth(step.value) : step.value
        });
      });
    }
    return context;
  }, [globalFilters, drilldownPath]);
  if (!chartId || !data) return null;
  let title = "";
  let showLimit = false;
  let showSort = false;
  let desc = "";
  if (chartId === 'timeline') {
    title = "Trend over Time";
    desc = DEFINITIONS.trend;
  } else if (chartId === 'platforms') {
    title = "The Economics of Platforms";
    desc = DEFINITIONS.platforms;
  } else if (chartId === 'tracks') {
    title = "Deep Track Performance";
    showLimit = true;
    showSort = true;
    desc = DEFINITIONS.tracks;
  } else if (chartId === 'countries') {
    title = "Deep Geographic Footprint";
    showLimit = true;
    showSort = true;
    desc = DEFINITIONS.countries;
  } else if (chartId === 'channels') {
    title = "Discovery Funnel Breakdown";
    desc = DEFINITIONS.channels;
  }
  const metricColor = localMetric === 'revenue' ? '#10b981' : '#3b82f6';
  const handleModalChartClick = (type, e) => {
    onClose();
    onDrilldown(type, e);
  };
  return React.createElement("div", {
    className: "fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-6"
  }, React.createElement("div", {
    className: "absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer transition-opacity",
    onClick: onClose
  }), React.createElement("div", {
    className: "relative w-full h-full max-w-7xl bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
  }, React.createElement("div", {
    className: "p-4 md:p-6 border-b border-gray-800 bg-gray-900/50"
  }, React.createElement("div", {
    className: "flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
  }, React.createElement("div", null, React.createElement("h2", {
    className: "text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-3 cursor-help",
    title: desc
  }, React.createElement(Maximize2, {
    size: 20,
    className: "text-indigo-400"
  }), " ", title), React.createElement("p", {
    className: "text-sm text-gray-500 mt-1"
  }, "Fullscreen analysis mode. Interacting with the chart will close this view and initiate a context drilldown.")), React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 w-full md:w-auto"
  }, React.createElement("div", {
    className: "flex items-center bg-gray-900 border border-gray-700 rounded-lg p-1"
  }, React.createElement("button", {
    onClick: () => setLocalMetric('revenue'),
    className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${localMetric === 'revenue' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'text-gray-500 hover:text-gray-300 border border-transparent'}`
  }, React.createElement(DollarSign, {
    size: 14
  }), " Margin"), React.createElement("button", {
    onClick: () => setLocalMetric('quantity'),
    className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${localMetric === 'quantity' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'text-gray-500 hover:text-gray-300 border border-transparent'}`
  }, React.createElement(BarChart2, {
    size: 14
  }), " Volume")), chartId === 'platforms' && React.createElement("button", {
    onClick: () => setLocalLogScale(!localLogScale),
    className: `flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-semibold transition-colors ${localLogScale ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400' : 'bg-gray-900 border-gray-700 text-gray-300 hover:text-white'}`
  }, "Scale: ", localLogScale ? 'LOG' : 'LIN'), showLimit && React.createElement("div", {
    className: "flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5"
  }, React.createElement(Hash, {
    size: 14,
    className: "text-gray-500"
  }), React.createElement("select", {
    value: limit,
    onChange: e => setLimit(Number(e.target.value)),
    className: "bg-transparent text-xs text-gray-300 font-semibold focus:outline-none cursor-pointer"
  }, React.createElement("option", {
    value: 10
  }, "Top 10"), React.createElement("option", {
    value: 25
  }, "Top 25"), React.createElement("option", {
    value: 50
  }, "Top 50"), React.createElement("option", {
    value: 100
  }, "Top 100"), React.createElement("option", {
    value: 10000
  }, "All"))), showSort && React.createElement("button", {
    onClick: () => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc'),
    className: "flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 border border-gray-700 rounded-lg text-xs font-semibold text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
  }, sortOrder === 'desc' ? React.createElement(ArrowDownAZ, {
    size: 14
  }) : React.createElement(ArrowUpAZ, {
    size: 14
  }), React.createElement("span", {
    className: "hidden sm:inline"
  }, "Sort ", sortOrder.toUpperCase())), React.createElement("button", {
    onClick: onClose,
    className: "p-2 ml-auto md:ml-2 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 rounded-lg transition border border-rose-500/20"
  }, React.createElement(X, {
    size: 18
  })))), activeContext.length > 0 && React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-gray-800/60 w-full px-4 md:px-6"
  }, React.createElement("span", {
    className: "text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5"
  }, React.createElement(Filter, {
    size: 12,
    className: "text-indigo-400"
  }), " Context Hierarchy:"), React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5"
  }, React.createElement("span", {
    className: "text-[10px] sm:text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded font-medium"
  }, "Global"), activeContext.map((item, idx) => React.createElement(React.Fragment, {
    key: idx
  }, React.createElement(ChevronRight, {
    size: 12,
    className: "text-gray-600"
  }), React.createElement("span", {
    className: "text-[10px] sm:text-xs text-gray-200 bg-gray-800 border border-gray-700 px-2 py-1 rounded-md"
  }, React.createElement("span", {
    className: "text-gray-500 uppercase text-[9px] mr-1 tracking-wider"
  }, item.label, ":"), item.val)))))), React.createElement("div", {
    className: "flex-1 p-4 md:p-8 min-h-[400px] bg-gray-950 overflow-hidden relative"
  }, chartId === 'timeline' && React.createElement(TrendChart, {
    data: displayData,
    activeMetric: localMetric,
    metricColor: metricColor,
    onChartClick: handleModalChartClick
  }), chartId === 'platforms' && React.createElement(PlatformScatterChart, {
    data: displayData,
    isLogScale: localLogScale,
    onChartClick: handleModalChartClick
  }), chartId === 'tracks' && React.createElement("div", {
    className: "h-full overflow-y-auto pr-4 custom-scrollbar"
  }, React.createElement("div", {
    style: {
      height: Math.max(400, displayData.length * 40)
    }
  }, React.createElement(HorizontalBarChart, {
    data: displayData,
    activeMetric: localMetric,
    metricColor: metricColor,
    onChartClick: handleModalChartClick,
    drilldownKey: "track"
  }))), chartId === 'countries' && React.createElement(VerticalBarChart, {
    data: displayData,
    activeMetric: localMetric,
    metricColor: metricColor,
    onChartClick: handleModalChartClick,
    drilldownKey: "country"
  }), chartId === 'channels' && React.createElement(FunnelChart, {
    data: displayData,
    activeMetric: localMetric,
    onChartClick: handleModalChartClick
  }))));
};
const DrilldownDrawer = ({
  path,
  setPath,
  baseData,
  activeMetric,
  setActiveMetric,
  globalFilters
}) => {
  const [expandedDrawerChart, setExpandedDrawerChart] = useState(null);
  const aggregated = useMemo(() => {
    if (!path.length || !baseData.length) return null;
    let filtered = [...baseData];
    path.forEach(step => {
      if (step.type === 'month') {
        filtered = filtered.filter(row => row.month === step.value);
      } else {
        filtered = filtered.filter(row => row[step.type] === step.value);
      }
    });
    return aggregateMetrics(filtered);
  }, [path, baseData]);
  const {
    topTracksDrawer,
    topCountriesDrawer,
    topPlatformsDrawer
  } = useMemo(() => {
    if (!aggregated) return {
      topTracksDrawer: [],
      topCountriesDrawer: [],
      topPlatformsDrawer: []
    };
    const sortByMetric = (a, b) => b[activeMetric] - a[activeMetric];
    return {
      topTracksDrawer: [...aggregated.tracks].sort(sortByMetric).slice(0, 10),
      topCountriesDrawer: [...aggregated.countries].sort(sortByMetric).slice(0, 10),
      topPlatformsDrawer: [...aggregated.platforms].sort(sortByMetric)
    };
  }, [aggregated, activeMetric]);
  if (!path.length || !aggregated) return null;
  const currentContext = path[path.length - 1];
  const handleChartClick = (type, data) => {
    if (data && data.activePayload && data.activePayload.length > 0) {
      const val = type === 'month' ? data.activePayload[0].payload.month : data.activePayload[0].payload.name;
      setPath([...path, {
        type,
        value: val
      }]);
    } else if (data && data.name) {
      setPath([...path, {
        type,
        value: data.name
      }]);
    }
  };
  const metricColor = activeMetric === 'revenue' ? '#10b981' : '#3b82f6';
  const metricName = activeMetric === 'revenue' ? 'Revenue ($)' : 'Volume (Streams/Uses)';
  const HeaderActions = ({
    id
  }) => React.createElement("div", {
    className: "flex items-center gap-2 sm:ml-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric(activeMetric === 'revenue' ? 'quantity' : 'revenue'),
    className: "text-[10px] font-normal text-gray-400 bg-gray-800 hover:bg-gray-700 hover:text-white px-2 py-1 rounded w-max transition-colors flex items-center gap-1 cursor-pointer"
  }, React.createElement(RefreshCcw, {
    size: 12,
    className: "opacity-70"
  }), " Filtered by ", metricName), React.createElement("button", {
    onClick: () => setExpandedDrawerChart(id),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand"
  }, React.createElement(Maximize2, {
    size: 14
  })));
  return React.createElement("div", {
    className: "fixed inset-0 z-50 flex justify-end"
  }, React.createElement("div", {
    className: "absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer transition-opacity",
    onClick: () => setPath([])
  }), React.createElement("div", {
    className: "relative w-full max-w-3xl bg-gray-950 border-l border-gray-800 shadow-2xl h-full overflow-y-auto transform transition-transform p-4 md:p-6 flex flex-col"
  }, React.createElement("button", {
    onClick: () => setPath([]),
    className: "absolute top-4 right-4 p-3 rounded-full hover:bg-gray-800 text-gray-400 transition z-10"
  }, React.createElement(X, {
    size: 20
  })), React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 text-sm text-gray-400 mb-6 bg-gray-900 p-3 rounded-lg border border-gray-800 pr-12"
  }, React.createElement("span", {
    className: "cursor-pointer hover:text-white transition font-medium py-1 px-2",
    onClick: () => setPath([])
  }, "Overview"), path.map((step, idx) => React.createElement(React.Fragment, {
    key: idx
  }, React.createElement(ChevronRight, {
    size: 14,
    className: "text-gray-600"
  }), React.createElement("span", {
    className: `cursor-pointer transition py-1 px-2 rounded-md ${idx === path.length - 1 ? 'text-gray-100 font-semibold bg-gray-800' : 'hover:text-white hover:bg-gray-800'}`,
    onClick: () => setPath(path.slice(0, idx + 1))
  }, React.createElement("span", {
    className: "uppercase text-[10px] tracking-wider text-gray-500 mr-1"
  }, step.type, ":"), step.type === 'month' ? formatMonth(step.value) : step.value)))), React.createElement("div", {
    className: "mb-6"
  }, React.createElement("h2", {
    className: "text-2xl md:text-3xl font-bold text-white leading-tight"
  }, "Deep Dive: ", currentContext.type === 'month' ? formatMonth(currentContext.value) : currentContext.value), React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-3 mt-4"
  }, React.createElement("div", {
    className: "bg-gray-900 px-4 py-3 rounded-lg border border-gray-800 flex-1"
  }, React.createElement("h3", {
    className: "text-xs text-gray-500 uppercase font-semibold tracking-wider flex items-center gap-1 cursor-help border-b border-dashed border-gray-500/50 w-max pb-0.5",
    title: DEFINITIONS.margin
  }, React.createElement(DollarSign, {
    size: 14
  }), " Subset Margin"), React.createElement("p", {
    className: "text-xl sm:text-2xl font-bold text-emerald-400 mt-1.5"
  }, "$", aggregated.totalRev.toFixed(2))), React.createElement("div", {
    className: "bg-gray-900 px-4 py-3 rounded-lg border border-gray-800 flex-1"
  }, React.createElement("h3", {
    className: "text-xs text-gray-500 uppercase font-semibold tracking-wider flex items-center gap-1 cursor-help border-b border-dashed border-gray-500/50 w-max pb-0.5",
    title: DEFINITIONS.volume
  }, React.createElement(Music, {
    size: 14
  }), " Subset Volume"), React.createElement("p", {
    className: "text-xl sm:text-2xl font-bold text-blue-400 mt-1.5"
  }, aggregated.totalQty.toLocaleString())), React.createElement("div", {
    className: "bg-gray-900 px-4 py-3 rounded-lg border border-gray-800 flex-1"
  }, React.createElement("h3", {
    className: "text-xs text-gray-500 uppercase font-semibold tracking-wider flex items-center gap-1 cursor-help border-b border-dashed border-gray-500/50 w-max pb-0.5",
    title: DEFINITIONS.yield
  }, React.createElement(Calculator, {
    size: 14
  }), " Avg Yield"), React.createElement("p", {
    className: "text-xl sm:text-2xl font-bold text-indigo-400 mt-1.5"
  }, "$", aggregated.avgYield.toFixed(4))))), React.createElement("div", {
    className: "space-y-6 flex-1 pb-10"
  }, path.length + (globalFilters.service !== 'All' ? 1 : 0) + (globalFilters.country !== 'All' ? 1 : 0) + (globalFilters.track !== 'All' ? 1 : 0) + (globalFilters.channel !== 'All' ? 1 : 0) >= 5 && React.createElement("div", {
    className: "h-full flex flex-col items-center justify-center text-gray-500 bg-gray-900 rounded-xl border border-gray-800 border-dashed p-8"
  }, React.createElement(Activity, {
    size: 32,
    className: "mb-4 text-gray-600"
  }), React.createElement("p", {
    className: "text-lg text-gray-300 font-medium text-center"
  }, "Maximum Granularity Reached."), React.createElement("p", {
    className: "text-sm mt-2 text-center"
  }, "You have drilled down to the absolute base intersection of this data path.")), !path.some(p => p.type === 'month') && aggregated.timeline.length > 1 && React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-5 rounded-xl hover:border-gray-700 transition"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-4"
  }, React.createElement("h3", {
    className: "text-sm md:text-md font-semibold text-gray-200 cursor-help",
    title: DEFINITIONS.trend
  }, "Trend over Time"), React.createElement(HeaderActions, {
    id: "timeline"
  })), React.createElement("div", {
    className: "h-56"
  }, React.createElement(TrendChart, {
    data: aggregated.timeline,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick
  }))), !path.some(p => p.type === 'service') && globalFilters.service === 'All' && topPlatformsDrawer.length > 0 && React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-5 rounded-xl hover:border-gray-700 transition"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-4"
  }, React.createElement("h3", {
    className: "text-sm md:text-md font-semibold text-gray-200 cursor-help",
    title: DEFINITIONS.platforms
  }, "Top Platforms"), React.createElement(HeaderActions, {
    id: "platforms"
  })), React.createElement("div", {
    className: "h-64"
  }, React.createElement(HorizontalBarChart, {
    data: topPlatformsDrawer.slice(0, 10),
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick,
    drilldownKey: "service"
  }))), !path.some(p => p.type === 'country') && globalFilters.country === 'All' && topCountriesDrawer.length > 0 && React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-5 rounded-xl hover:border-gray-700 transition"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-4"
  }, React.createElement("h3", {
    className: "text-sm md:text-md font-semibold text-gray-200 cursor-help",
    title: DEFINITIONS.countries
  }, "Top Geographies"), React.createElement(HeaderActions, {
    id: "countries"
  })), React.createElement("div", {
    className: "h-64"
  }, React.createElement(VerticalBarChart, {
    data: topCountriesDrawer,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick,
    drilldownKey: "country"
  }))), !path.some(p => p.type === 'track') && globalFilters.track === 'All' && topTracksDrawer.length > 0 && React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-5 rounded-xl hover:border-gray-700 transition"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-4"
  }, React.createElement("h3", {
    className: "text-sm md:text-md font-semibold text-gray-200 cursor-help",
    title: DEFINITIONS.tracks
  }, "Top Tracks"), React.createElement(HeaderActions, {
    id: "tracks"
  })), React.createElement("div", {
    className: "h-64"
  }, React.createElement(HorizontalBarChart, {
    data: topTracksDrawer,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick,
    drilldownKey: "track"
  }))))), React.createElement(ExpandedChartModal, {
    chartId: expandedDrawerChart,
    data: aggregated,
    onClose: () => setExpandedDrawerChart(null),
    onDrilldown: handleChartClick,
    defaultMetric: activeMetric,
    initialLogScale: true,
    globalFilters: globalFilters,
    drilldownPath: path
  }));
};
function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [rawRecords, setRawRecords] = useState([]);
  const [availableMonths, setAvailableMonths] = useState([]);
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [globalFilters, setGlobalFilters] = useState({
    service: 'All',
    track: 'All',
    country: 'All',
    channel: 'All'
  });
  const [drilldownPath, setDrilldownPath] = useState([]);
  const [activeMetric, setActiveMetric] = useState('revenue');
  const [expandedChart, setExpandedChart] = useState(null);
  const [isLogScale, setIsLogScale] = useState(true);
  const [pendingUpload, setPendingUpload] = useState(null);
  const [showTips, setShowTips] = useState(() => {
    try {
      return localStorage.getItem('artistan_skip_tips_v2') !== 'true';
    } catch (e) {
      return true;
    }
  });
  const [tipIndex, setTipIndex] = useState(0);
  const TIPS = [{
    title: "Expand for Deep Controls",
    text: "Look for the expand icon in the top right of any chart to open a fullscreen view with deep controls like custom limits, sorting, and isolated metrics."
  }, {
    title: "Contextual Drilldown",
    text: "Tap any bar, dot, line, or pie slice directly on the charts to instantly drill down and isolate that specific data point."
  }, {
    title: "Advanced Filters",
    text: "Tap the sliders icon in the header to apply global filters for specific platforms, tracks, countries, or channels."
  }, {
    title: "Time Presets",
    text: "Use the 6M, 1Y, or All buttons in the date picker for instant macro-time filtering without the hassle of dropdowns."
  }];
  const handleSkipTips = () => {
    try {
      localStorage.setItem('artistan_skip_tips_v2', 'true');
    } catch (e) {}
    setShowTips(false);
  };
  const handleNextTip = () => {
    if (tipIndex < TIPS.length - 1) {
      setTipIndex(prev => prev + 1);
    } else {
      setShowTips(false);
    }
  };
  const processFiles = async files => {
    setIsProcessing(true);
    const newRecords = [];
    const incomingMonthsSet = new Set();
    for (let file of files) {
      const text = await file.text();
      const cleanText = text.replace(/^\uFEFF/, '');
      const rows = parseCSV(cleanText);
      if (rows.length < 2) continue;
      const headers = rows[0].map(h => (h || '').trim().toLowerCase());
      const isTuneCore = headers.some(h => h.includes('sales period')) && headers.some(h => h.includes('store name'));
      let idxMonth, idxService, idxTrack, idxCountry, idxChannel, idxQty;
      let idxAmountDue, idxNetRev, idxShare, idxTotalEarned, idxCommission;
      if (isTuneCore) {
        idxMonth = headers.findIndex(h => h.includes('sales period'));
        idxService = headers.findIndex(h => h.includes('store name'));
        idxTrack = headers.findIndex(h => h.includes('song title'));
        idxCountry = headers.findIndex(h => h.includes('country of sale'));
        idxChannel = headers.findIndex(h => h.includes('sales type'));
        idxQty = headers.findIndex(h => h.includes('units sold'));
        idxTotalEarned = headers.findIndex(h => h.includes('total earned'));
        idxCommission = headers.findIndex(h => h.includes('commission'));
      } else {
        idxMonth = headers.findIndex(h => h.includes('transaction month') || h.includes('statement period'));
        if (idxMonth === -1) idxMonth = 0;
        idxService = headers.findIndex(h => h === 'service');
        idxTrack = headers.findIndex(h => h === 'track title');
        idxCountry = headers.findIndex(h => h === 'country');
        idxChannel = headers.findIndex(h => h === 'channel');
        idxQty = headers.findIndex(h => h === 'quantity');
        idxAmountDue = headers.findIndex(h => h === 'amount due in usd');
        idxNetRev = headers.findIndex(h => h === 'net revenue in usd');
        idxShare = headers.findIndex(h => h === 'your share %');
      }
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row || row.length < 3) continue;
        const rawMonth = row[idxMonth];
        let month = rawMonth;
        if (isTuneCore && rawMonth && rawMonth.length >= 7) {
          month = rawMonth.substring(0, 7);
        }
        const service = row[idxService];
        const track = row[idxTrack];
        if (!service || !track || !month) continue;
        incomingMonthsSet.add(month);
        let country = row[idxCountry] || 'Unknown';
        if (isTuneCore && country.length === 2) {
          try {
            const regionNames = new Intl.DisplayNames(['en'], {
              type: 'region'
            });
            country = regionNames.of(country) || country;
          } catch (e) {
            country = TC_COUNTRY_MAP[country] || country;
          }
        }
        let channel = row[idxChannel] || 'Unknown';
        if (isTuneCore) {
          const sLower = service.toLowerCase();
          const ugcPlatforms = ['tiktok', 'facebook', 'instagram', 'snapchat', 'content id'];
          if (ugcPlatforms.some(p => sLower.includes(p))) {
            channel = 'User Generated Content';
          } else {
            channel = 'Subscription Streaming';
          }
        }
        let actualRevenue = 0;
        if (isTuneCore) {
          const earned = parseFloat(row[idxTotalEarned]) || 0;
          const comm = idxCommission > -1 ? parseFloat(row[idxCommission]) || 0 : 0;
          actualRevenue = earned - comm;
        } else {
          if (idxAmountDue > -1 && row[idxAmountDue]) {
            actualRevenue = parseFloat(row[idxAmountDue]) || 0;
          } else if (idxNetRev > -1 && row[idxNetRev]) {
            const net = parseFloat(row[idxNetRev]) || 0;
            const share = idxShare > -1 && row[idxShare] ? parseFloat(row[idxShare]) / 100 : 1;
            actualRevenue = net * share;
          }
        }
        newRecords.push({
          month,
          service,
          track,
          country,
          channel,
          quantity: parseFloat(row[idxQty]) || 0,
          revenue: actualRevenue
        });
      }
    }
    if (rawRecords.length > 0) {
      const incomingArr = Array.from(incomingMonthsSet);
      const overlaps = incomingArr.filter(m => availableMonths.includes(m));
      if (overlaps.length > 0) {
        setPendingUpload({
          records: newRecords,
          incomingMonths: incomingArr,
          overlaps
        });
        setIsProcessing(false);
        return;
      }
    }
    commitData(newRecords, Array.from(incomingMonthsSet), 'add');
  };
  const commitData = (recordsToCommit, incomingMonths, resolution = 'add', overlaps = []) => {
    setIsProcessing(true);
    let finalExisting = [...rawRecords];
    let finalIncoming = [...recordsToCommit];
    if (resolution === 'overwrite') {
      finalExisting = finalExisting.filter(r => !overlaps.includes(r.month));
    } else if (resolution === 'skip') {
      finalIncoming = finalIncoming.filter(r => !overlaps.includes(r.month));
    }
    const combinedRecords = [...finalExisting, ...finalIncoming];
    const allMonthsSet = new Set();
    combinedRecords.forEach(r => allMonthsSet.add(r.month));
    const sortedMonths = Array.from(allMonthsSet).sort();
    const newStart = dateRange.start || (sortedMonths.length > 0 ? sortedMonths[0] : '');
    const newEnd = dateRange.end || (sortedMonths.length > 0 ? sortedMonths[sortedMonths.length - 1] : '');
    setAvailableMonths(sortedMonths);
    setDateRange({
      start: newStart,
      end: newEnd
    });
    setRawRecords(combinedRecords);
    setPendingUpload(null);
    setIsProcessing(false);
  };
  const handleFileChange = e => {
    if (e.target.files.length > 0) processFiles(Array.from(e.target.files));
  };
  const filterOptions = useMemo(() => {
    const services = new Set();
    const tracks = new Set();
    const countries = new Set();
    const channels = new Set();
    rawRecords.forEach(r => {
      if (r.service) services.add(r.service);
      if (r.track) tracks.add(r.track);
      if (r.country) countries.add(r.country);
      if (r.channel) channels.add(r.channel);
    });
    return {
      services: Array.from(services).sort(),
      tracks: Array.from(tracks).sort(),
      countries: Array.from(countries).sort(),
      channels: Array.from(channels).sort()
    };
  }, [rawRecords]);
  const baseFilteredRecords = useMemo(() => {
    if (!rawRecords.length) return [];
    let filtered = rawRecords.filter(r => r.month >= dateRange.start && r.month <= dateRange.end);
    if (globalFilters.service !== 'All') filtered = filtered.filter(r => r.service === globalFilters.service);
    if (globalFilters.track !== 'All') filtered = filtered.filter(r => r.track === globalFilters.track);
    if (globalFilters.country !== 'All') filtered = filtered.filter(r => r.country === globalFilters.country);
    if (globalFilters.channel !== 'All') filtered = filtered.filter(r => r.channel === globalFilters.channel);
    return filtered;
  }, [rawRecords, dateRange, globalFilters]);
  const globalData = useMemo(() => {
    if (!baseFilteredRecords.length) return null;
    return aggregateMetrics(baseFilteredRecords);
  }, [baseFilteredRecords]);
  const handleChartClick = (type, data) => {
    if (data && data.activePayload && data.activePayload.length > 0) {
      const val = type === 'month' ? data.activePayload[0].payload.month : data.activePayload[0].payload.name;
      setDrilldownPath([{
        type,
        value: val
      }]);
    } else if (data && data.name) {
      setDrilldownPath([{
        type,
        value: data.name
      }]);
    }
  };
  const hasActiveFilters = Object.values(globalFilters).some(v => v !== 'All');
  const renderFilterSelect = (label, filterKey, options) => React.createElement("div", {
    className: "flex flex-col gap-1.5 w-full"
  }, React.createElement("label", {
    className: "text-xs text-gray-500 uppercase tracking-wider font-semibold"
  }, label), React.createElement("select", {
    value: globalFilters[filterKey],
    onChange: e => setGlobalFilters(prev => ({
      ...prev,
      [filterKey]: e.target.value
    })),
    className: "w-full bg-gray-800 border border-gray-700 text-sm text-gray-200 rounded-lg px-3 py-3 md:py-2.5 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer"
  }, React.createElement("option", {
    value: "All"
  }, "All ", label, "s"), options.map(opt => React.createElement("option", {
    key: opt,
    value: opt
  }, opt))));
  const metricColor = activeMetric === 'revenue' ? '#10b981' : '#3b82f6';
  const metricName = activeMetric === 'revenue' ? 'Revenue ($)' : 'Volume (Streams/Uses)';
  const {
    topTracksMain,
    topCountriesMain,
    topChannelsMain,
    sortedPlatformsMain
  } = useMemo(() => {
    if (!globalData) return {
      topTracksMain: [],
      topCountriesMain: [],
      topChannelsMain: [],
      sortedPlatformsMain: []
    };
    const sortByMetric = (a, b) => b[activeMetric] - a[activeMetric];
    return {
      topTracksMain: [...globalData.tracks].sort(sortByMetric).slice(0, 10),
      topCountriesMain: [...globalData.countries].sort(sortByMetric).slice(0, 10),
      topChannelsMain: [...globalData.channels].sort(sortByMetric),
      sortedPlatformsMain: [...globalData.platforms].sort(sortByMetric)
    };
  }, [globalData, activeMetric]);
  const mainScatterData = useMemo(() => {
    return globalData?.platforms.filter(p => p.quantity > 0 && p.revenue > 0) || [];
  }, [globalData]);
  const Disclaimers = () => React.createElement("div", {
    className: "mt-8 border-t border-gray-800 pt-6 pb-6"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6"
  }, React.createElement("div", {
    className: "flex items-start gap-3 text-gray-500 bg-gray-900/50 p-4 rounded-lg flex-1"
  }, React.createElement(ShieldAlert, {
    size: 18,
    className: "text-indigo-500/70 flex-shrink-0 mt-0.5"
  }), React.createElement("div", {
    className: "text-xs space-y-2 leading-relaxed"
  }, React.createElement("p", null, React.createElement("strong", {
    className: "text-gray-400"
  }, "100% Local Privacy:"), " artistan processes data strictly within your browser. No files, statements, or financial metrics are uploaded, stored, or transmitted to any server."), React.createElement("p", null, React.createElement("strong", {
    className: "text-gray-400"
  }, "Data Aggregation Caveats:"), " Financial figures shown are aggregated estimates derived from the CSVs provided. True accounting may vary based on platform-specific commission tiers, missing distributor fields, or exchange rates."))), React.createElement("a", {
    href: "https://abhikism.com/work/#contact",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "flex-shrink-0 flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-indigo-400 transition-colors bg-gray-900/50 px-4 py-3 sm:py-4 rounded-lg border border-gray-800 hover:border-indigo-500/30 w-full sm:w-auto justify-center"
  }, React.createElement(Mail, {
    size: 14
  }), "Feedback & Bugs")), React.createElement("div", {
    className: "flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-gray-800/50 text-[10px] text-gray-600 uppercase tracking-wider font-semibold"
  }, React.createElement("div", null, React.createElement("span", null, "artistan v2.5.1"), React.createElement("span", {
    className: "mx-2 opacity-50"
  }, "|"), React.createElement("span", null, "Created by #abhikism & Gemini")), React.createElement("div", null, React.createElement("a", {
    href: "https://www.abhikism.com",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "hover:text-indigo-400 transition-colors"
  }, "www.abhikism.com"))));
  const ConflictModal = () => {
    if (!pendingUpload) return null;
    const {
      records,
      incomingMonths,
      overlaps
    } = pendingUpload;
    return React.createElement("div", {
      className: "fixed inset-0 z-[80] flex items-center justify-center p-4"
    }, React.createElement("div", {
      className: "absolute inset-0 bg-black/80 backdrop-blur-sm"
    }), React.createElement("div", {
      className: "relative w-full max-w-xl bg-gray-900 border border-amber-500/50 rounded-2xl shadow-2xl p-6 md:p-8 animate-in zoom-in-95 duration-200"
    }, React.createElement("div", {
      className: "flex items-center gap-3 text-amber-400 mb-4"
    }, React.createElement(AlertTriangle, {
      size: 28
    }), React.createElement("h2", {
      className: "text-2xl font-bold text-white"
    }, "Date Overlap Detected")), React.createElement("p", {
      className: "text-gray-300 text-sm mb-4 leading-relaxed"
    }, "The CSV files you uploaded contain data for months that already exist in your dashboard.", React.createElement("br", null), React.createElement("br", null), "Overlapping months: ", React.createElement("span", {
      className: "font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded"
    }, overlaps.slice(0, 3).map(formatMonth).join(', '), overlaps.length > 3 ? ` + ${overlaps.length - 3} more` : '')), React.createElement("p", {
      className: "text-gray-400 text-xs mb-6 uppercase tracking-wider font-semibold"
    }, "How would you like to handle the conflict?"), React.createElement("div", {
      className: "space-y-3"
    }, React.createElement("button", {
      onClick: () => commitData(records, incomingMonths, 'overwrite', overlaps),
      className: "w-full flex items-start gap-4 p-4 bg-gray-950 border border-gray-800 hover:border-indigo-500 hover:bg-indigo-500/10 rounded-xl transition text-left group"
    }, React.createElement(RefreshCcw, {
      size: 20,
      className: "text-indigo-400 mt-0.5 group-hover:text-indigo-300"
    }), React.createElement("div", null, React.createElement("h4", {
      className: "text-gray-100 font-semibold text-sm"
    }, "Overwrite Existing Data"), React.createElement("p", {
      className: "text-xs text-gray-500 mt-1"
    }, "Delete the old records for the conflicting months and replace them with this new data."))), React.createElement("button", {
      onClick: () => commitData(records, incomingMonths, 'skip', overlaps),
      className: "w-full flex items-start gap-4 p-4 bg-gray-950 border border-gray-800 hover:border-emerald-500 hover:bg-emerald-500/10 rounded-xl transition text-left group"
    }, React.createElement(XCircle, {
      size: 20,
      className: "text-emerald-400 mt-0.5 group-hover:text-emerald-300"
    }), React.createElement("div", null, React.createElement("h4", {
      className: "text-gray-100 font-semibold text-sm"
    }, "Skip Overlapping Data"), React.createElement("p", {
      className: "text-xs text-gray-500 mt-1"
    }, "Keep the existing data exactly as is. Only append new data for completely new months."))), React.createElement("button", {
      onClick: () => commitData(records, incomingMonths, 'add', overlaps),
      className: "w-full flex items-start gap-4 p-4 bg-gray-950 border border-gray-800 hover:border-amber-500 hover:bg-amber-500/10 rounded-xl transition text-left group"
    }, React.createElement(Layers, {
      size: 20,
      className: "text-amber-400 mt-0.5 group-hover:text-amber-300"
    }), React.createElement("div", null, React.createElement("h4", {
      className: "text-gray-100 font-semibold text-sm"
    }, "Add Alongside (Merge)"), React.createElement("p", {
      className: "text-xs text-gray-500 mt-1"
    }, "Keep everything and merge them together. Warning: May cause duplicate volume/margin metrics.")))), React.createElement("div", {
      className: "mt-6 pt-4 border-t border-gray-800 flex justify-end"
    }, React.createElement("button", {
      onClick: () => setPendingUpload(null),
      className: "text-sm font-semibold text-gray-400 hover:text-white px-4 py-2 transition"
    }, "Cancel Upload"))));
  };
  if (!rawRecords.length) {
    return React.createElement("div", {
      className: "min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4 font-sans text-gray-100"
    }, React.createElement("div", {
      className: "w-full max-w-lg bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 text-center shadow-2xl flex flex-col mt-auto mb-auto"
    }, React.createElement(Activity, {
      className: "w-16 h-16 text-indigo-500 mx-auto mb-6"
    }), React.createElement("h1", {
      className: "text-3xl font-bold text-white mb-2 tracking-tight"
    }, "artistan"), React.createElement("p", {
      className: "text-gray-400 mb-8"
    }, "Upload historical CSVs from ", React.createElement("b", null, "Soundrop"), " or ", React.createElement("b", null, "TuneCore"), ". Map correlations and recursively drill down into your data."), React.createElement("label", {
      className: "cursor-pointer relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-700 rounded-xl bg-gray-800 hover:bg-gray-750 transition-colors group mb-6"
    }, isProcessing ? React.createElement("div", {
      className: "animate-pulse flex flex-col items-center p-4"
    }, React.createElement(FileSpreadsheet, {
      className: "w-10 h-10 text-indigo-500 mb-3"
    }), React.createElement("span", {
      className: "text-indigo-400 font-medium"
    }, "Parsing Multi-Source Data...")) : React.createElement("div", {
      className: "flex flex-col items-center p-4"
    }, React.createElement(UploadCloud, {
      className: "w-10 h-10 text-gray-500 group-hover:text-indigo-400 transition-colors mb-3"
    }), React.createElement("span", {
      className: "text-gray-300 font-medium mb-1"
    }, "Tap to Upload CSVs")), React.createElement("input", {
      type: "file",
      accept: ".csv",
      multiple: true,
      className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
      onChange: handleFileChange,
      disabled: isProcessing
    }))), React.createElement("div", {
      className: "w-full max-w-lg mt-auto"
    }, React.createElement(Disclaimers, null)));
  }
  return React.createElement("div", {
    className: "min-h-screen bg-gray-950 text-gray-100 p-4 md:p-6 font-sans overflow-x-hidden relative w-full"
  }, React.createElement(ConflictModal, null), showTips && rawRecords.length > 0 && React.createElement("div", {
    className: "fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-80 bg-gray-900 border border-indigo-500/30 shadow-2xl rounded-xl p-4 md:p-5 z-[60] animate-in slide-in-from-bottom-5 fade-in duration-300"
  }, React.createElement("div", {
    className: "flex items-start justify-between gap-3 mb-2"
  }, React.createElement("div", {
    className: "flex items-center gap-2 text-indigo-400 font-semibold text-xs uppercase tracking-wider"
  }, React.createElement(Lightbulb, {
    size: 14,
    className: "text-amber-400"
  }), "Tip ", tipIndex + 1, " of ", TIPS.length), React.createElement("button", {
    onClick: handleSkipTips,
    className: "text-gray-500 hover:text-gray-300 p-1.5 -mr-1.5 -mt-1.5 rounded-full hover:bg-gray-800 transition-colors"
  }, React.createElement(X, {
    size: 14
  }))), React.createElement("h4", {
    className: "text-gray-100 font-bold text-base mb-1.5"
  }, TIPS[tipIndex].title), React.createElement("p", {
    className: "text-sm text-gray-400 mb-5 leading-relaxed"
  }, TIPS[tipIndex].text), React.createElement("div", {
    className: "flex items-center justify-between mt-2 pt-3 border-t border-gray-800"
  }, React.createElement("button", {
    onClick: handleSkipTips,
    className: "text-xs text-gray-500 hover:text-rose-400 font-medium py-2 px-1 transition-colors"
  }, "Skip All"), React.createElement("button", {
    onClick: handleNextTip,
    className: "bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
  }, tipIndex < TIPS.length - 1 ? 'Next Tip' : 'Got it!'))), React.createElement(DrilldownDrawer, {
    path: drilldownPath,
    setPath: setDrilldownPath,
    baseData: baseFilteredRecords,
    activeMetric: activeMetric,
    setActiveMetric: setActiveMetric,
    globalFilters: globalFilters
  }), React.createElement(ExpandedChartModal, {
    chartId: expandedChart,
    data: globalData,
    onClose: () => setExpandedChart(null),
    onDrilldown: handleChartClick,
    defaultMetric: activeMetric,
    initialLogScale: isLogScale,
    globalFilters: globalFilters,
    drilldownPath: []
  }), React.createElement("header", {
    className: "mb-6 border-b border-gray-800 pb-6 w-full"
  }, React.createElement("div", {
    className: "flex flex-col xl:flex-row xl:items-start justify-between gap-6 w-full"
  }, React.createElement("div", null, React.createElement("h1", {
    className: "text-3xl font-bold text-white tracking-tight flex items-center gap-3"
  }, React.createElement(Activity, {
    className: "text-indigo-500"
  }), "artistan"), React.createElement("p", {
    className: "text-gray-400 mt-1 flex items-center gap-2 text-sm"
  }, React.createElement(Info, {
    size: 14,
    className: "flex-shrink-0"
  }), " Filter explicitly, or tap any chart to drill down contextually.")), React.createElement("div", {
    className: "flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full xl:w-auto"
  }, React.createElement("div", {
    className: "flex items-center bg-gray-900 border border-gray-800 rounded-lg p-1 shadow-inner w-full sm:w-auto overflow-x-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric('revenue'),
    className: `flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 text-sm font-semibold rounded-md transition-all ${activeMetric === 'revenue' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'text-gray-500 hover:text-gray-300 border border-transparent'}`
  }, React.createElement(DollarSign, {
    size: 14
  }), " Margin"), React.createElement("button", {
    onClick: () => setActiveMetric('quantity'),
    className: `flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 text-sm font-semibold rounded-md transition-all ${activeMetric === 'quantity' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 'text-gray-500 hover:text-gray-300 border border-transparent'}`
  }, React.createElement(BarChart2, {
    size: 14
  }), " Volume")), React.createElement("div", {
    className: "flex gap-2 w-full sm:w-auto"
  }, React.createElement("button", {
    onClick: () => setShowFilters(!showFilters),
    title: "Toggle Advanced Filters",
    className: `relative p-3 md:p-2 flex-1 sm:flex-none rounded-lg border transition-colors flex items-center justify-center ${showFilters ? 'bg-gray-800 border-gray-600 text-white' : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'}`
  }, React.createElement(SlidersHorizontal, {
    size: 18
  }), hasActiveFilters && React.createElement("span", {
    className: "absolute -top-1 -right-1 flex h-3 w-3"
  }, React.createElement("span", {
    className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"
  }), React.createElement("span", {
    className: "relative inline-flex rounded-full h-3 w-3 bg-indigo-500 border border-gray-900"
  }))), React.createElement("label", {
    className: "cursor-pointer flex-1 sm:flex-none justify-center bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 md:py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
  }, React.createElement(UploadCloud, {
    size: 16
  }), " ", React.createElement("span", {
    className: "hidden sm:inline"
  }, "Append Data"), React.createElement("span", {
    className: "sm:hidden"
  }, "Append"), React.createElement("input", {
    type: "file",
    accept: ".csv",
    multiple: true,
    className: "hidden",
    onChange: handleFileChange
  }))), React.createElement("div", {
    className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg p-1.5 shadow-inner w-full sm:w-auto"
  }, availableMonths.length > 0 && React.createElement("div", {
    className: "flex items-center justify-between sm:justify-start gap-1 pb-2 sm:pb-0 sm:pr-3 border-b sm:border-b-0 sm:border-r border-gray-700/60 mb-2 sm:mb-0 w-full sm:w-auto"
  }, React.createElement("button", {
    onClick: () => setDateRange({
      start: availableMonths[Math.max(0, availableMonths.length - 6)],
      end: availableMonths[availableMonths.length - 1]
    }),
    className: "flex-1 sm:flex-none px-3 py-2 sm:py-1 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-indigo-400 hover:bg-gray-800 rounded transition-all"
  }, "6M"), React.createElement("button", {
    onClick: () => setDateRange({
      start: availableMonths[Math.max(0, availableMonths.length - 12)],
      end: availableMonths[availableMonths.length - 1]
    }),
    className: "flex-1 sm:flex-none px-3 py-2 sm:py-1 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-indigo-400 hover:bg-gray-800 rounded transition-all"
  }, "1Y"), React.createElement("button", {
    onClick: () => setDateRange({
      start: availableMonths[0],
      end: availableMonths[availableMonths.length - 1]
    }),
    className: "flex-1 sm:flex-none px-3 py-2 sm:py-1 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-indigo-400 hover:bg-gray-800 rounded transition-all"
  }, "All")), React.createElement("div", {
    className: "flex items-center justify-between gap-2 w-full sm:w-auto px-1"
  }, React.createElement(Calendar, {
    size: 16,
    className: "text-gray-500 hidden sm:block"
  }), React.createElement("select", {
    value: dateRange.start,
    onChange: e => setDateRange(prev => ({
      ...prev,
      start: e.target.value
    })),
    className: "flex-1 sm:flex-none bg-transparent text-sm text-gray-300 font-medium focus:outline-none cursor-pointer py-2 sm:py-1 max-w-full sm:max-w-[100px]"
  }, availableMonths.map(m => React.createElement("option", {
    key: `start-${m}`,
    value: m,
    disabled: m > dateRange.end,
    className: "bg-gray-800 text-gray-200 disabled:text-gray-600"
  }, formatMonth(m)))), React.createElement("span", {
    className: "text-gray-600 text-xs font-bold px-1"
  }, "TO"), React.createElement("select", {
    value: dateRange.end,
    onChange: e => setDateRange(prev => ({
      ...prev,
      end: e.target.value
    })),
    className: "flex-1 sm:flex-none bg-transparent text-sm text-gray-300 font-medium focus:outline-none cursor-pointer py-2 sm:py-1 pr-1 max-w-full sm:max-w-[100px]"
  }, availableMonths.map(m => React.createElement("option", {
    key: `end-${m}`,
    value: m,
    disabled: m < dateRange.start,
    className: "bg-gray-800 text-gray-200 disabled:text-gray-600"
  }, formatMonth(m)))), (dateRange.start !== availableMonths[0] || dateRange.end !== availableMonths[availableMonths.length - 1]) && React.createElement("div", {
    className: "pl-2 border-l border-gray-800 flex items-center"
  }, React.createElement("button", {
    onClick: () => setDateRange({
      start: availableMonths[0],
      end: availableMonths[availableMonths.length - 1]
    }),
    className: "p-2 sm:p-1 text-gray-400 hover:text-indigo-400 hover:bg-gray-800 rounded transition-all",
    title: "Reset to All Time"
  }, React.createElement(RefreshCcw, {
    size: 16,
    className: "sm:w-[14px] sm:h-[14px]"
  }))))))), showFilters && React.createElement("div", {
    className: "mt-6 bg-gray-900 border border-gray-800 p-4 md:p-5 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 animate-in fade-in duration-200 shadow-lg w-full"
  }, renderFilterSelect('Platform', 'service', filterOptions.services), renderFilterSelect('Track', 'track', filterOptions.tracks), renderFilterSelect('Country', 'country', filterOptions.countries), renderFilterSelect('Channel', 'channel', filterOptions.channels), hasActiveFilters && React.createElement("div", {
    className: "col-span-full flex justify-end mt-2"
  }, React.createElement("button", {
    onClick: () => setGlobalFilters({
      service: 'All',
      track: 'All',
      country: 'All',
      channel: 'All'
    }),
    className: "text-sm font-semibold text-rose-400 hover:text-rose-300 transition flex items-center justify-center gap-2 bg-rose-500/10 px-4 py-3 md:py-2 rounded-lg w-full sm:w-auto"
  }, React.createElement(RefreshCcw, {
    size: 14
  }), " Reset Filters")))), React.createElement("div", {
    className: "grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8 w-full"
  }, React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 sm:p-5 rounded-xl shadow-sm col-span-2 lg:col-span-1"
  }, React.createElement("div", {
    className: "flex items-center gap-3 text-gray-400 mb-2"
  }, React.createElement(DollarSign, {
    size: 18,
    className: "text-emerald-500"
  }), React.createElement("h3", {
    className: "font-semibold text-xs uppercase tracking-wider cursor-help border-b border-dashed border-gray-500/50 pb-0.5",
    title: DEFINITIONS.margin
  }, "Take-Home Margin")), React.createElement("p", {
    className: "text-2xl sm:text-3xl font-bold text-gray-100"
  }, "$", globalData.totalRev.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 sm:p-5 rounded-xl shadow-sm col-span-1 lg:col-span-1"
  }, React.createElement("div", {
    className: "flex items-center gap-3 text-gray-400 mb-2"
  }, React.createElement(Music, {
    size: 18,
    className: "text-blue-500"
  }), React.createElement("h3", {
    className: "font-semibold text-xs uppercase tracking-wider cursor-help border-b border-dashed border-gray-500/50 pb-0.5",
    title: DEFINITIONS.volume
  }, "Total Volume")), React.createElement("p", {
    className: "text-xl sm:text-3xl font-bold text-gray-100"
  }, globalData.totalQty.toLocaleString())), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 sm:p-5 rounded-xl shadow-sm col-span-1 lg:col-span-1"
  }, React.createElement("div", {
    className: "flex items-center gap-3 text-gray-400 mb-2"
  }, React.createElement(Calculator, {
    size: 18,
    className: "text-indigo-400"
  }), React.createElement("h3", {
    className: "font-semibold text-xs uppercase tracking-wider cursor-help border-b border-dashed border-gray-500/50 pb-0.5",
    title: DEFINITIONS.yield
  }, "Avg Yield")), React.createElement("p", {
    className: "text-xl sm:text-3xl font-bold text-gray-100"
  }, "$", globalData.avgYield.toFixed(4))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 sm:p-5 rounded-xl shadow-sm col-span-1 lg:col-span-1"
  }, React.createElement("div", {
    className: "flex items-center gap-3 text-gray-400 mb-2"
  }, React.createElement(TrendingUp, {
    size: 18,
    className: "text-indigo-400"
  }), React.createElement("h3", {
    className: "font-semibold text-xs uppercase tracking-wider cursor-help border-b border-dashed border-gray-500/50 pb-0.5",
    title: DEFINITIONS.earner
  }, "Top Earner")), React.createElement("p", {
    className: "text-lg sm:text-xl font-bold text-gray-100 truncate cursor-pointer hover:text-indigo-400 transition-colors",
    onClick: () => setDrilldownPath([{
      type: 'track',
      value: globalData.topTrack
    }])
  }, globalData.topTrack)), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 sm:p-5 rounded-xl shadow-sm col-span-1 lg:col-span-1"
  }, React.createElement("div", {
    className: "flex items-center gap-3 text-gray-400 mb-2"
  }, React.createElement(Smartphone, {
    size: 18,
    className: "text-amber-400"
  }), React.createElement("h3", {
    className: "font-semibold text-xs uppercase tracking-wider cursor-help border-b border-dashed border-gray-500/50 pb-0.5",
    title: DEFINITIONS.viral
  }, "Most Viral")), React.createElement("p", {
    className: "text-lg sm:text-xl font-bold text-gray-100 truncate cursor-pointer hover:text-amber-400 transition-colors",
    onClick: () => setDrilldownPath([{
      type: 'track',
      value: globalData.topViral
    }])
  }, globalData.topViral))), React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-6 w-full"
  }, React.createElement("div", {
    className: "col-span-1 lg:col-span-2 bg-gray-900 border border-gray-800 p-4 md:p-6 rounded-xl shadow-sm hover:border-gray-700 transition-colors group"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-1 text-gray-100"
  }, React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement(LineChartIcon, {
    size: 20,
    className: activeMetric === 'revenue' ? "text-emerald-500" : "text-blue-500"
  }), React.createElement("h2", {
    className: "text-lg font-semibold cursor-help",
    title: DEFINITIONS.trend
  }, "Trend over Time")), React.createElement("div", {
    className: "flex items-center gap-2 sm:ml-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric(activeMetric === 'revenue' ? 'quantity' : 'revenue'),
    className: "text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-800 hover:bg-gray-700 hover:text-white px-2 py-1 rounded w-max transition-colors flex items-center gap-1 cursor-pointer",
    title: "Click to toggle metric"
  }, React.createElement(RefreshCcw, {
    size: 12,
    className: "opacity-70"
  }), " Filtered by ", metricName), React.createElement("button", {
    onClick: () => setExpandedChart('timeline'),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand with Deeper Controls"
  }, React.createElement(Maximize2, {
    size: 14
  })))), React.createElement("p", {
    className: "text-sm text-gray-500 mb-6 hidden sm:block"
  }, "Performance mapped linearly over the selected dates."), React.createElement("div", {
    className: "h-56 md:h-72 w-full cursor-pointer"
  }, React.createElement(TrendChart, {
    data: globalData.timeline,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick
  }))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-6 rounded-xl shadow-sm hover:border-gray-700 transition-colors group w-full"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-1 text-gray-100"
  }, React.createElement("h2", {
    className: "text-lg font-semibold cursor-help",
    title: DEFINITIONS.platforms
  }, "The Economics of Platforms"), React.createElement("div", {
    className: "sm:ml-auto flex items-center gap-3"
  }, React.createElement("div", {
    className: "flex gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider"
  }, React.createElement("button", {
    onClick: () => setIsLogScale(!isLogScale),
    className: `flex items-center gap-1 px-2 py-1 border rounded transition-colors ${isLogScale ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400' : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-gray-200'}`,
    title: "Toggle between Logarithmic and Linear scales."
  }, React.createElement(Scaling, {
    size: 12
  }), " Scale: ", isLogScale ? 'LOG' : 'LIN')), React.createElement("button", {
    onClick: () => setExpandedChart('platforms'),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand with Deeper Controls"
  }, React.createElement(Maximize2, {
    size: 14
  })))), React.createElement("p", {
    className: "text-sm text-gray-500 mb-6 hidden sm:block"
  }, "Volume (X) vs Margin (Y). Identifies platform conversion strength."), React.createElement("div", {
    className: "h-56 md:h-72 w-full cursor-pointer mt-4 sm:mt-0"
  }, React.createElement(PlatformScatterChart, {
    data: mainScatterData,
    isLogScale: isLogScale,
    onChartClick: handleChartClick
  }))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-6 rounded-xl shadow-sm hover:border-gray-700 transition-colors w-full"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-1 text-gray-100"
  }, React.createElement("h2", {
    className: "text-lg font-semibold cursor-help",
    title: DEFINITIONS.tracks
  }, "Track Performance"), React.createElement("div", {
    className: "flex items-center gap-2 sm:ml-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric(activeMetric === 'revenue' ? 'quantity' : 'revenue'),
    className: "text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-800 hover:bg-gray-700 hover:text-white px-2 py-1 rounded w-max transition-colors flex items-center gap-1 cursor-pointer",
    title: "Click to toggle metric"
  }, React.createElement(RefreshCcw, {
    size: 12,
    className: "opacity-70"
  }), " Filtered by ", metricName), React.createElement("button", {
    onClick: () => setExpandedChart('tracks'),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand with Deeper Controls"
  }, React.createElement(Maximize2, {
    size: 14
  })))), React.createElement("p", {
    className: "text-sm text-gray-500 mb-6 hidden sm:block"
  }, "Tap any bar to isolate and analyze that specific track's spread."), React.createElement("div", {
    className: "h-56 md:h-72 w-full cursor-pointer mt-4 sm:mt-0"
  }, React.createElement(HorizontalBarChart, {
    data: topTracksMain,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick,
    drilldownKey: "track"
  }))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-6 rounded-xl shadow-sm hover:border-gray-700 transition-colors w-full"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-1 text-gray-100"
  }, React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement(Globe, {
    size: 20,
    className: activeMetric === 'revenue' ? "text-emerald-500" : "text-blue-500"
  }), React.createElement("h2", {
    className: "text-lg font-semibold cursor-help",
    title: DEFINITIONS.countries
  }, "Geographic Footprint")), React.createElement("div", {
    className: "flex items-center gap-2 sm:ml-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric(activeMetric === 'revenue' ? 'quantity' : 'revenue'),
    className: "text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-800 hover:bg-gray-700 hover:text-white px-2 py-1 rounded w-max transition-colors flex items-center gap-1 cursor-pointer",
    title: "Click to toggle metric"
  }, React.createElement(RefreshCcw, {
    size: 12,
    className: "opacity-70"
  }), " Filtered by ", metricName), React.createElement("button", {
    onClick: () => setExpandedChart('countries'),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand with Deeper Controls"
  }, React.createElement(Maximize2, {
    size: 14
  })))), React.createElement("p", {
    className: "text-sm text-gray-500 mb-6 hidden sm:block"
  }, "Tap a country to map context."), React.createElement("div", {
    className: "h-56 md:h-72 w-full cursor-pointer mt-4 sm:mt-0"
  }, React.createElement(VerticalBarChart, {
    data: topCountriesMain,
    activeMetric: activeMetric,
    metricColor: metricColor,
    onChartClick: handleChartClick,
    drilldownKey: "country"
  }))), React.createElement("div", {
    className: "bg-gray-900 border border-gray-800 p-4 md:p-6 rounded-xl shadow-sm hover:border-gray-700 transition-colors w-full"
  }, React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center gap-2 mb-1 text-gray-100"
  }, React.createElement("h2", {
    className: "text-lg font-semibold cursor-help",
    title: DEFINITIONS.channels
  }, "Discovery Funnel"), React.createElement("div", {
    className: "flex items-center gap-2 sm:ml-auto"
  }, React.createElement("button", {
    onClick: () => setActiveMetric(activeMetric === 'revenue' ? 'quantity' : 'revenue'),
    className: "text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-800 hover:bg-gray-700 hover:text-white px-2 py-1 rounded w-max transition-colors flex items-center gap-1 cursor-pointer",
    title: "Click to toggle metric"
  }, React.createElement(RefreshCcw, {
    size: 12,
    className: "opacity-70"
  }), " Split by ", metricName), React.createElement("button", {
    onClick: () => setExpandedChart('channels'),
    className: "p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-indigo-400 rounded transition",
    title: "Expand with Deeper Controls"
  }, React.createElement(Maximize2, {
    size: 14
  })))), React.createElement("p", {
    className: "text-sm text-gray-500 mb-4 hidden sm:block"
  }, "Categorical split of acquisition channels."), React.createElement("div", {
    className: "h-56 md:h-72 w-full flex items-center justify-center cursor-pointer mt-4 sm:mt-0"
  }, React.createElement(FunnelChart, {
    data: topChannelsMain,
    activeMetric: activeMetric,
    onChartClick: handleChartClick
  })))), React.createElement(Disclaimers, null));
}
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(App, null));
