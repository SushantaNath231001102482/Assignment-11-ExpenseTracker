
import { useMemo, useRef, useState } from "react";

import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Stack,
  TextField,
  Toolbar,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import {
  DashboardRounded,
  BarChartRounded,
  ShoppingBagOutlined,
  PeopleAltOutlined,
  AttachMoneyRounded,
  TrendingUpRounded,
  SearchRounded,
  DarkModeRounded,
  LightModeRounded,
  RestartAltRounded,
  NotificationsNoneRounded,
  CalendarTodayRounded,
  AssessmentRounded
} from "@mui/icons-material";

import {
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend
} from "recharts";

// ======================================
// SAMPLE ORDERS DATA
// ======================================

const orders = [
  {
    id: "ORD-1001",
    customer: "Aarav Sharma",
    date: "2026-12-10",
    category: "Electronics",
    amount: 12999,
    status: "Completed"
  },
  {
    id: "ORD-1002",
    customer: "Priya Das",
    date: "2026-12-10",
    category: "Fashion",
    amount: 2499,
    status: "Processing"
  },
  {
    id: "ORD-1003",
    customer: "Rahul Roy",
    date: "2026-12-09",
    category: "Home",
    amount: 5890,
    status: "Pending"
  },
  {
    id: "ORD-1004",
    customer: "Sneha Paul",
    date: "2026-12-08",
    category: "Electronics",
    amount: 18999,
    status: "Completed"
  },
  {
    id: "ORD-1005",
    customer: "Ishita Sen",
    date: "2026-12-07",
    category: "Beauty",
    amount: 1499,
    status: "Cancelled"
  },
  {
    id: "ORD-1006",
    customer: "Arjun Bose",
    date: "2026-12-06",
    category: "Fashion",
    amount: 3299,
    status: "Processing"
  },
  {
    id: "ORD-1007",
    customer: "Mira Ghosh",
    date: "2026-12-05",
    category: "Home",
    amount: 7999,
    status: "Completed"
  },
  {
    id: "ORD-1008",
    customer: "Dev Mukherjee",
    date: "2026-12-04",
    category: "Beauty",
    amount: 999,
    status: "Pending"
  },
  {
    id: "ORD-1009",
    customer: "Ananya Roy",
    date: "2026-12-03",
    category: "Electronics",
    amount: 15999,
    status: "Completed"
  },
  {
    id: "ORD-1010",
    customer: "Rohan Das",
    date: "2026-12-02",
    category: "Fashion",
    amount: 3999,
    status: "Cancelled"
  }
];

// ======================================
// CHART DATA
// ======================================

const trendData = [
  { month: "Jul", revenue: 42000, sales: 120 },
  { month: "Aug", revenue: 51000, sales: 145 },
  { month: "Sep", revenue: 47000, sales: 138 },
  { month: "Oct", revenue: 64000, sales: 180 },
  { month: "Nov", revenue: 59000, sales: 169 },
  { month: "Dec", revenue: 78000, sales: 215 }
];

const colors = {
  Completed: "#16c784",
  Processing: "#3985ff",
  Pending: "#f5a623",
  Cancelled: "#ef4444"
};

// ======================================
// METRIC CARD
// ======================================

function MetricCard({ title, value, caption, icon, color, change }) {
  return (
    <Card className="metric-card" elevation={0}>
      <CardContent>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            {title}
          </Typography>

          <Avatar
            sx={{
              width: 44,
              height: 44,
              bgcolor: `${color}20`,
              color
            }}
          >
            {icon}
          </Avatar>
        </Stack>

        <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
          <Typography variant="h4" fontWeight={800}>
            {value}
          </Typography>

          <Chip
            size="small"
            label={change}
            sx={{
              height: 23,
              bgcolor: "rgba(34,197,94,0.16)",
              color: "#4ade80",
              fontWeight: 700,
              fontSize: 11
            }}
          />
        </Stack>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 0.8 }}
        >
          {caption}
        </Typography>
      </CardContent>
    </Card>
  );
}

// ======================================
// STATUS CHIP
// ======================================

function StatusChip({ status }) {
  return (
    <Chip
      size="small"
      label={status}
      sx={{
        minWidth: 95,
        fontWeight: 700,
        color: colors[status],
        bgcolor: `${colors[status]}20`,
        borderRadius: 2
      }}
    />
  );
}

// ======================================
// MAIN APP
// ======================================

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  // NAVIGATION
  const [activeSection, setActiveSection] = useState("dashboard");

  // SECTION REFERENCES
  const dashboardRef = useRef(null);
  const analyticsRef = useRef(null);
  const ordersRef = useRef(null);
  const customersRef = useRef(null);

  // FILTER STATES
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");

  // ======================================
  // NAVIGATION SCROLL
  // ======================================

  const scrollToSection = (section, ref) => {
    setActiveSection(section);

    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // ======================================
  // FILTER ORDERS
  // ======================================

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesCategory =
        category === "All" || order.category === category;

      const matchesStatus =
        status === "All" || order.status === status;

      const matchesSearch =
        `${order.id} ${order.customer}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFrom =
        !fromDate || order.date >= fromDate;

      const matchesTo =
        !toDate || order.date <= toDate;

      return (
        matchesCategory &&
        matchesStatus &&
        matchesSearch &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [category, status, fromDate, toDate, search]);

  // ======================================
  // DASHBOARD CALCULATIONS
  // ======================================

  const revenue = filteredOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.amount, 0);

  const sales = filteredOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  const statusData = [
    "Completed",
    "Processing",
    "Pending",
    "Cancelled"
  ].map((name) => ({
    name,
    value: filteredOrders.filter(
      (order) => order.status === name
    ).length
  }));

  // ======================================
  // CUSTOMER DATA
  // ======================================

  const customerData = useMemo(() => {
    const uniqueCustomers = [
      ...new Set(filteredOrders.map((order) => order.customer))
    ];

    return uniqueCustomers.map((customer) => {
      const customerOrders = filteredOrders.filter(
        (order) => order.customer === customer
      );

      return {
        name: customer,
        totalOrders: customerOrders.length,
        totalAmount: customerOrders.reduce(
          (sum, order) => sum + order.amount,
          0
        )
      };
    });
  }, [filteredOrders]);

  // ======================================
  // RESET FILTERS
  // ======================================

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setFromDate("");
    setToDate("");
    setSearch("");
  };

  // ======================================
  // CHART THEME
  // ======================================

  const chartText = darkMode ? "#cbd5e1" : "#64748b";
  const chartGrid = darkMode ? "#30394c" : "#e8edf5";

  const tooltipStyle = {
    backgroundColor: darkMode ? "#20283a" : "#ffffff",
    border: `1px solid ${darkMode ? "#38435a" : "#e5e7eb"}`,
    borderRadius: "10px",
    color: darkMode ? "#ffffff" : "#1e293b"
  };

  // ======================================
  // NAVIGATION BUTTON STYLE
  // ======================================

  const navButtonStyle = (section) => ({
    color: activeSection === section ? "#ffffff" : "text.secondary",
    bgcolor: activeSection === section ? "#8052f5" : "transparent",
    borderRadius: 2,
    width: 43,
    height: 43,
    "&:hover": {
      bgcolor: "#8052f5",
      color: "#ffffff"
    },
    transition: "all 0.25s ease"
  });

  // ======================================
  // MAIN UI
  // ======================================

  return (
    <Box className={`app-shell ${darkMode ? "dark-theme" : ""}`}>

      {/* STICKY NAVBAR */}

      <AppBar
        position="sticky"
        elevation={0}
        className="topbar"
      >
        <Toolbar
          className="toolbar"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            minHeight: 76,
            flexWrap: "wrap"
          }}
        >

          {/* BRAND */}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            className="brand-section"
          >
            <Avatar
              sx={{
                width: 44,
                height: 44,
                bgcolor: "#7255f7",
                borderRadius: 2
              }}
            >
              <DashboardRounded />
            </Avatar>

            <Box>
              <Typography variant="h6" fontWeight={800} color="text.primary">
                Orderly
              </Typography>

              <Typography variant="caption" color="text.secondary">
                Order Management Dashboard
              </Typography>
            </Box>
          </Stack>

          {/* CENTER NAVIGATION - FOUR ICONS ONLY */}

          <Stack
            direction="row"
            spacing={0.5}
            className="top-navigation"
            sx={{
              p: 0.7,
              borderRadius: 5,
              background: darkMode ? "#171b28" : "#eef0f7",
              border: "1px solid",
              borderColor: darkMode ? "#30364a" : "#dce1ed"
            }}
          >
            <IconButton
              onClick={() => scrollToSection("dashboard", dashboardRef)}
              sx={navButtonStyle("dashboard")}
              title="Dashboard"
            >
              <DashboardRounded />
            </IconButton>

            <IconButton
              onClick={() => scrollToSection("analytics", analyticsRef)}
              sx={navButtonStyle("analytics")}
              title="Analytics"
            >
              <BarChartRounded />
            </IconButton>

            <IconButton
              onClick={() => scrollToSection("orders", ordersRef)}
              sx={navButtonStyle("orders")}
              title="Orders"
            >
              <ShoppingBagOutlined />
            </IconButton>

            <IconButton
              onClick={() => scrollToSection("customers", customersRef)}
              sx={navButtonStyle("customers")}
              title="Customers"
            >
              <PeopleAltOutlined />
            </IconButton>
          </Stack>

          {/* ADMIN AND THEME */}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            className="admin-section"
          >
            <IconButton
              onClick={() => setDarkMode(!darkMode)}
              className="theme-toggle"
              title="Toggle Theme"
            >
              {darkMode ? <LightModeRounded /> : <DarkModeRounded />}
            </IconButton>

            <IconButton
              className="theme-toggle"
              title="Notifications"
            >
              <NotificationsNoneRounded />
            </IconButton>

            <Typography variant="body2" color="text.secondary">
              Admin
            </Typography>

            <Avatar sx={{ bgcolor: "#7255f7", color: "#fff" }}>
              A
            </Avatar>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* MAIN CONTENT */}

      <Container maxWidth="xl" sx={{ py: 4 }}>

        {/* DASHBOARD SECTION */}

        <Box
          ref={dashboardRef}
          id="dashboard"
          sx={{ scrollMarginTop: "25px", mb: 3 }}
        >
          <Box className="page-heading">
            <Box>
              <Typography variant="h4" fontWeight={800}>
                Dashboard Overview
              </Typography>

              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Welcome back! Here's your business overview.
              </Typography>
            </Box>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <Chip
                icon={<CalendarTodayRounded />}
                label="December 2026"
                className="date-badge"
              />

              <Button
                variant="contained"
                startIcon={<AssessmentRounded />}
                sx={{
                  background: "linear-gradient(135deg,#9b5cff,#673de6)",
                  color: "#fff",
                  px: 2,
                  py: 1,
                  "&:hover": {
                    background: "linear-gradient(135deg,#8745ed,#5430d2)"
                  }
                }}
              >
                View Reports
              </Button>
            </Stack>
          </Box>

          {/* SUMMARY CARDS */}

          <Grid container spacing={2.2}>
            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <MetricCard
                title="Revenue"
                value={`₹${revenue.toLocaleString("en-IN")}`}
                caption="From filtered orders"
                icon={<AttachMoneyRounded />}
                color="#a855f7"
                change="+18.2%"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <MetricCard
                title="Sales"
                value={sales}
                caption="Completed sales"
                icon={<TrendingUpRounded />}
                color="#13c997"
                change="+12.5%"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <MetricCard
                title="Orders"
                value={filteredOrders.length}
                caption="Orders matching filters"
                icon={<ShoppingBagOutlined />}
                color="#f59e0b"
                change="+8.4%"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
              <MetricCard
                title="Customers"
                value={customers}
                caption="Unique customers"
                icon={<PeopleAltOutlined />}
                color="#ec4899"
                change="+6.2%"
              />
            </Grid>
          </Grid>
        </Box>

        {/* FILTER SECTION */}

        <Card className="panel" elevation={0} sx={{ mb: 3 }}>
          <CardContent>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mb: 2.5 }}
            >
              <Box>
                <Typography variant="h6" fontWeight={800}>
                  Filter Orders
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Narrow down dashboard data
                </Typography>
              </Box>

              <Button
                onClick={resetFilters}
                startIcon={<RestartAltRounded />}
              >
                Reset Filters
              </Button>
            </Stack>

            <Grid container spacing={2}>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  From Date
                </Typography>

                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  To Date
                </Typography>

                <TextField
                  fullWidth
                  size="small"
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 2 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Category
                </Typography>

                <FormControl fullWidth size="small">
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {["All", "Electronics", "Fashion", "Home", "Beauty"].map(
                      (item) => (
                        <MenuItem key={item} value={item}>
                          {item}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 2 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Status
                </Typography>

                <FormControl fullWidth size="small">
                  <Select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    {[
                      "All",
                      "Completed",
                      "Processing",
                      "Pending",
                      "Cancelled"
                    ].map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, md: 2 }}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Search
                </Typography>

                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <SearchRounded sx={{ mr: 1, color: "text.secondary" }} />
                    )
                  }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* ANALYTICS SECTION */}

        <Box
          ref={analyticsRef}
          id="analytics"
          sx={{ scrollMarginTop: "25px", mb: 3 }}
        >
          <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
            Analytics Overview
          </Typography>

          <Grid container spacing={2.2}>

            {/* REVENUE AND SALES */}

            <Grid size={{ xs: 12, lg: 8 }}>
              <Card className="panel chart-panel" elevation={0}>
                <CardContent>
                  <Typography variant="h6" fontWeight={800}>
                    Revenue &amp; Sales Trend
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Monthly business performance overview
                  </Typography>

                  <Box sx={{ width: "100%", height: 330 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={trendData}
                        margin={{ top: 12, right: 18, left: 8, bottom: 5 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke={chartGrid}
                        />

                        <XAxis
                          dataKey="month"
                          axisLine={false}
                          tickLine={false}
                          stroke={chartText}
                        />

                        <YAxis
                          yAxisId="left"
                          axisLine={false}
                          tickLine={false}
                          stroke={chartText}
                        />

                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          axisLine={false}
                          tickLine={false}
                          stroke={chartText}
                        />

                        <Tooltip contentStyle={tooltipStyle} />
                        <Legend />

                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="revenue"
                          name="Revenue (₹)"
                          stroke="#a78bfa"
                          strokeWidth={3}
                          dot={{ r: 4, fill: "#a78bfa" }}
                          activeDot={{ r: 7 }}
                        />

                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="sales"
                          name="Sales"
                          stroke="#13c997"
                          strokeWidth={3}
                          dot={{ r: 4, fill: "#13c997" }}
                          activeDot={{ r: 7 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* ORDER STATUS */}

            <Grid size={{ xs: 12, lg: 4 }}>
              <Card
                className="panel chart-panel"
                elevation={0}
                sx={{
                  background: darkMode
                    ? "linear-gradient(145deg,#9b5cf6,#7139dd)"
                    : "#ffffff",
                  border: "1px solid #a56bff"
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    sx={{ color: darkMode ? "#fff" : "#172554" }}
                  >
                    Order Status
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mb: 1,
                      color: darkMode ? "#eee1ff" : "#64748b"
                    }}
                  >
                    Status breakdown of filtered orders
                  </Typography>

                  <Box sx={{ width: "100%", height: 230 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={88}
                          paddingAngle={3}
                        >
                          {statusData.map((item) => (
                            <Cell
                              key={item.name}
                              fill={colors[item.name]}
                              stroke="transparent"
                            />
                          ))}
                        </Pie>

                        <Tooltip contentStyle={tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>

                  <Stack spacing={1.5}>
                    {statusData.map((item) => (
                      <Stack
                        key={item.name}
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                      >
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Box
                            sx={{
                              width: 10,
                              height: 10,
                              borderRadius: "50%",
                              bgcolor: colors[item.name]
                            }}
                          />

                          <Typography
                            variant="body2"
                            sx={{ color: darkMode ? "#fff" : "#334155" }}
                          >
                            {item.name}
                          </Typography>
                        </Stack>

                        <Typography
                          fontWeight={700}
                          variant="body2"
                          sx={{ color: darkMode ? "#fff" : "#334155" }}
                        >
                          {item.value}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* ORDERS SECTION */}

        <Box
          ref={ordersRef}
          id="orders"
          sx={{ scrollMarginTop: "25px", mb: 3 }}
        >
          <Card className="panel" elevation={0}>
            <CardContent>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2 }}
              >
                <Box>
                  <Typography variant="h6" fontWeight={800}>
                    Recent Orders
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Latest orders based on selected filters
                  </Typography>
                </Box>

                <Chip
                  label={`${filteredOrders.length} Orders`}
                  sx={{
                    bgcolor: "rgba(139,92,246,0.15)",
                    color: "#a78bfa",
                    fontWeight: 700
                  }}
                />
              </Stack>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell align="right">Amount</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((order) => (
                        <TableRow key={order.id} hover>
                          <TableCell sx={{ fontWeight: 700 }}>
                            {order.id}
                          </TableCell>

                          <TableCell>{order.customer}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell>{order.category}</TableCell>

                          <TableCell align="right">
                            ₹{order.amount.toLocaleString("en-IN")}
                          </TableCell>

                          <TableCell>
                            <StatusChip status={order.status} />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                          No orders match these filters.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>

        {/* CUSTOMERS SECTION */}

        <Box
          ref={customersRef}
          id="customers"
          sx={{ scrollMarginTop: "25px", mb: 3 }}
        >
          <Card className="panel" elevation={0}>
            <CardContent>
              <Typography variant="h6" fontWeight={800}>
                Customers
              </Typography>

              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Customer information from filtered orders
              </Typography>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Customer Name</TableCell>
                      <TableCell>Orders</TableCell>
                      <TableCell align="right">Total Amount</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {customerData.length > 0 ? (
                      customerData.map((customer) => (
                        <TableRow key={customer.name} hover>
                          <TableCell>
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={1.5}
                            >
                              <Avatar
                                sx={{
                                  bgcolor: "#7255f7",
                                  width: 34,
                                  height: 34
                                }}
                              >
                                {customer.name.charAt(0)}
                              </Avatar>

                              {customer.name}
                            </Stack>
                          </TableCell>

                          <TableCell>{customer.totalOrders}</TableCell>

                          <TableCell align="right">
                            ₹{customer.totalAmount.toLocaleString("en-IN")}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3} align="center">
                          No customers found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>

        {/* FOOTER */}

        <Typography
          align="center"
          color="text.secondary"
          variant="caption"
          sx={{ display: "block", mt: 4, mb: 2 }}
        >
          © 2026 Orderly Dashboard | All Rights Reserved
        </Typography>

      </Container>
    </Box>
  );
}
