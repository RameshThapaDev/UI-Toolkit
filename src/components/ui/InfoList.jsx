import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

export function InfoList({
  items = [],
  dense = false,
  dividers = false,
  clickable = false,
  onItemClick,
  rightAction,
}) {
  return (
    <List dense={dense} disablePadding>
      {items.map((item) => {
        const content = (
          <>
            {item.avatar && (
              <ListItemAvatar>
                <Avatar src={item.avatar} sx={{ width: 34, height: 34 }}>
                  {item.avatarFallback}
                </Avatar>
              </ListItemAvatar>
            )}
            {item.icon && <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>}
            <ListItemText primary={item.primary} secondary={item.secondary} />
            {(item.secondaryAction || rightAction?.(item)) && (
              <Box sx={{ ml: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                {item.secondaryAction}
                {rightAction?.(item)}
              </Box>
            )}
          </>
        );

        return (
          <ListItem
            key={item.id || item.primary}
            divider={dividers}
            disablePadding={clickable}
            secondaryAction={item.listSecondaryAction}
          >
            {clickable ? (
              <ListItemButton onClick={() => onItemClick?.(item)}>{content}</ListItemButton>
            ) : (
              content
            )}
          </ListItem>
        );
      })}
    </List>
  );
}
