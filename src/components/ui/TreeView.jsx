import { Fragment, useMemo, useState } from "react";
import {
  Box,
  Collapse,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";

function flattenNodeIds(nodes, ids = []) {
  nodes.forEach((node) => {
    ids.push(node.id);
    if (node.children?.length) flattenNodeIds(node.children, ids);
  });
  return ids;
}

export function TreeView({ nodes = [], selected, defaultExpanded, onSelect }) {
  const [internalSelected, setInternalSelected] = useState(selected || null);
  const [expanded, setExpanded] = useState(defaultExpanded || []);
  const selectedId = selected ?? internalSelected;
  const nodeIds = useMemo(() => flattenNodeIds(nodes), [nodes]);

  const toggleExpand = (id) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelect = (node) => {
    setInternalSelected(node.id);
    onSelect?.(node);
  };

  const renderNodes = (items, level = 0) => (
    <List disablePadding>
      {items.map((node) => {
        const hasChildren = !!node.children?.length;
        const isExpanded = expanded.includes(node.id);
        const isSelected = selectedId === node.id;

        return (
          <Fragment key={node.id}>
            <ListItemButton
              selected={isSelected}
              onClick={() => handleSelect(node)}
              sx={{ pl: 1 + level * 2, borderRadius: 1 }}
            >
              {hasChildren ? (
                <IconButton
                  size="small"
                  edge="start"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleExpand(node.id);
                  }}
                  aria-label={isExpanded ? "Collapse" : "Expand"}
                >
                  {isExpanded ? (
                    <ExpandMoreIcon fontSize="small" />
                  ) : (
                    <ChevronRightIcon fontSize="small" />
                  )}
                </IconButton>
              ) : (
                <Box sx={{ width: 28 }} />
              )}
              <ListItemIcon sx={{ minWidth: 28 }}>
                {node.icon ||
                  (hasChildren ? (
                    <FolderOutlinedIcon fontSize="small" />
                  ) : (
                    <InsertDriveFileOutlinedIcon fontSize="small" />
                  ))}
              </ListItemIcon>
              <ListItemText
                primary={node.label}
                primaryTypographyProps={{
                  variant: "body2",
                  sx: { fontWeight: isSelected ? 600 : 500 },
                }}
              />
            </ListItemButton>

            {hasChildren ? (
              <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                {renderNodes(node.children, level + 1)}
              </Collapse>
            ) : null}
          </Fragment>
        );
      })}
    </List>
  );

  if (!nodes.length || !nodeIds.length) return null;

  return renderNodes(nodes);
}
