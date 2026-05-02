import { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button, Container, List, ListItem, ListItemText, Chip, Box, FormControl, InputLabel, Select, MenuItem } from "@mui/material";

import { log } from "../../logging_middleware";
import { fetchNotifications, getTop10Priority, NotificationItem } from "./api";

export default function App() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [page, setPage] = useState<"priority" | "all">("priority");
  const [filterType, setFilterType] = useState<string>("All");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await log("frontend", "info", "page", "User opened application, fetching data");
    const data = await fetchNotifications();
    setNotifications(data);
  };

  const markAsRead = (id: string) => {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id]);
      log("frontend", "info", "component", `User read notification: ${id}`);
    }
  };

  const handleTabChange = (targetPage: "priority" | "all") => {
    setPage(targetPage);
    log("frontend", "info", "page", `User navigated to ${targetPage} page`);
  };

  const renderNotification = (n: NotificationItem) => {
    const isRead = readIds.includes(n.id);
    const bgColor = isRead ? "#f9f9f9" : "#ffffff";
    const fontWeight = isRead ? "normal" : "bold";

    return (
      <ListItem 
        key={n.id} 
        sx={{ backgroundColor: bgColor, mb: 2, border: "1px solid #e0e0e0", borderRadius: 2, cursor: "pointer" }}
        onClick={() => markAsRead(n.id)}
      >
        <ListItemText 
          primary={<Typography sx={{ fontWeight }}>{n.Message}</Typography>}
          secondary={`Received: ${n.TimeStamp}`} 
        />
        <Chip 
          label={n.Type} 
          color={n.Type === "Placement" ? "primary" : n.Type === "Result" ? "success" : "default"} 
        />
      </ListItem>
    );
  };

  const displayList = page === "priority" 
    ? getTop10Priority(notifications)
    : notifications.filter((n) => filterType === "All" || n.Type === filterType);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Campus Placement Portal
          </Typography>
          <Button color="inherit" onClick={() => handleTabChange("priority")}>
            Priority Inbox
          </Button>
          <Button color="inherit" onClick={() => handleTabChange("all")}>
            All Notifications
          </Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, maxWidth: 800 }}>
        <Typography variant="h4" gutterBottom>
          {page === "priority" ? "Top 10 Priority Inbox" : "All Notifications History"}
        </Typography>

        {page === "all" && (
          <FormControl sx={{ minWidth: 250, mb: 3, mt: 2 }}>
            <InputLabel>Filter by Category</InputLabel>
            <Select
              value={filterType}
              label="Filter by Category"
              onChange={(e) => {
                setFilterType(e.target.value);
                log("frontend", "info", "component", `User filtered by type: ${e.target.value}`);
              }}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Event">Event</MenuItem>
              <MenuItem value="Result">Result</MenuItem>
              <MenuItem value="Placement">Placement</MenuItem>
            </Select>
          </FormControl>
        )}

        <List>
          {displayList.map(renderNotification)}
          {displayList.length === 0 && (
            <Typography variant="body1" color="text.secondary">
              No notifications to display.
            </Typography>
          )}
        </List>
      </Container>
    </Box>
  );
}