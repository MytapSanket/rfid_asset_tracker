import { createContext, useContext, useState, useCallback } from "react";
import { SCAN_LOGS, RFID_TAGS, CABLE_ROUNDERS, FRAMES, LOCATIONS, READERS } from "../data/staticData";
import { useAuth } from "./AuthContext";

const AppContext = createContext(null);

const ACTIONS = ["check_in", "check_out"];
const READER_IDS = ["READER-01","READER-02","READER-03"];

export function AppProvider({ children }) {
  const { user } = useAuth();
  const [logs, setLogs] = useState([...SCAN_LOGS]);
  const [rfidTags, setRfidTags] = useState([...RFID_TAGS]);
  const [allAssets, setAllAssets] = useState([...CABLE_ROUNDERS, ...FRAMES]);
  const [isScanning, setIsScanning] = useState(false);
  const [lastScan, setLastScan] = useState(null);
  const [scanQueue, setScanQueue] = useState([]);
  const [notification, setNotification] = useState(null);

  const showNotification = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const simulateScan = useCallback(() => {
    if (!user) return;
    setIsScanning(true);
    const activeTags = rfidTags.filter(tag => tag.assetId && tag.status === "active");
    if (activeTags.length === 0) {
      setTimeout(() => {
        setIsScanning(false);
        showNotification("No active assigned tags available for scan.", "warn");
      }, 800);
      return;
    }

    setTimeout(() => {
      const tagInfo = activeTags[Math.floor(Math.random() * activeTags.length)];
      const asset = allAssets.find(a => a.id === tagInfo.assetId) || null;
      const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
      const location = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
      const readerId = READER_IDS[Math.floor(Math.random() * READER_IDS.length)];

      const newLog = {
        id: `LOG-${String(logs.length + 1).padStart(4, "0")}`,
        tagId: tagInfo.tagId,
        assetId: tagInfo.assetId,
        location,
        scannedBy: user.name,
        role: user.role,
        timestamp: new Date().toISOString(),
        action,
        reader: readerId,
      };

      setLastScan({ ...newLog, assetName: asset?.name, assetType: asset?.type });
      setLogs(prev => [newLog, ...prev]);
      setScanQueue(prev => [newLog, ...prev.slice(0, 4)]);
      setIsScanning(false);
      showNotification(`Tag ${tagInfo.tagId} ${action.replace("_"," ")} — ${asset?.name || "Unknown Asset"}`, "success");
    }, 1800);
  }, [user, logs.length, rfidTags, allAssets, showNotification]);

  const assignTagToAsset = (tagId, assetId) => {
    const currentTag = rfidTags.find(tag => tag.tagId === tagId);
    const previousAssetId = currentTag?.assetId;

    setRfidTags(prev => prev.map(tag => {
      if (tag.tagId !== tagId) return tag;
      return {
        ...tag,
        assetId: assetId || null,
        registeredOn: new Date().toISOString().split("T")[0],
        registeredBy: user?.name || "System",
        status: assetId ? "active" : "inactive",
      };
    }));

    if (assetId || previousAssetId) {
      setAllAssets(prev => prev.map(asset => {
        if (asset.id === assetId) return { ...asset, status: "active" };
        if (previousAssetId && asset.id === previousAssetId && previousAssetId !== assetId) return { ...asset, status: "inactive" };
        return asset;
      }));
    }

    showNotification(`Tag ${tagId} assigned to ${assetId || "no asset"}.`, "success");
  };

  return (
    <AppContext.Provider value={{
      logs, rfidTags, allAssets, isScanning, lastScan, scanQueue,
      notification, simulateScan, showNotification, assignTagToAsset
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
