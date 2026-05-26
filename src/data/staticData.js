export const CABLE_ROUNDERS = [
  { id: "CR-001", name: "Cable Rounder Alpha", type: "cable_rounder", diameter: "50mm", color: "Black", status: "active" },
  { id: "CR-002", name: "Cable Rounder Beta", type: "cable_rounder", diameter: "75mm", color: "Red", status: "active" },
  { id: "CR-003", name: "Cable Rounder Gamma", type: "cable_rounder", diameter: "100mm", color: "Blue", status: "maintenance" },
  { id: "CR-004", name: "Cable Rounder Delta", type: "cable_rounder", diameter: "50mm", color: "Green", status: "active" },
  { id: "CR-005", name: "Cable Rounder Epsilon", type: "cable_rounder", diameter: "75mm", color: "Yellow", status: "inactive" },
];

export const FRAMES = [
  { id: "WF-001", name: "Wooden Frame Teak-A", type: "wooden_frame", material: "Teak Wood", dimensions: "60x40cm", finish: "Polished", status: "active" },
  { id: "WF-002", name: "Wooden Frame Oak-B", type: "wooden_frame", material: "Oak Wood", dimensions: "80x60cm", finish: "Matte", status: "active" },
  { id: "WF-003", name: "Wooden Frame Pine-C", type: "wooden_frame", material: "Pine Wood", dimensions: "40x30cm", finish: "Raw", status: "maintenance" },
  { id: "MF-001", name: "Metal Frame Steel-X", type: "metal_frame", material: "Stainless Steel", dimensions: "60x40cm", finish: "Brushed", status: "active" },
  { id: "MF-002", name: "Metal Frame Alum-Y", type: "metal_frame", material: "Aluminum", dimensions: "80x60cm", finish: "Anodized", status: "active" },
  { id: "MF-003", name: "Metal Frame Iron-Z", type: "metal_frame", material: "Cast Iron", dimensions: "100x80cm", finish: "Powder Coated", status: "inactive" },
];

export const RFID_TAGS = [
  { tagId: "RFID-A1B2C3", assetId: "CR-001", frequency: "UHF 915MHz", registeredOn: "2024-11-10", registeredBy: "Arjun Singh", status: "active" },
  { tagId: "RFID-D4E5F6", assetId: "CR-002", frequency: "UHF 915MHz", registeredOn: "2024-11-12", registeredBy: "Priya Sharma", status: "active" },
  { tagId: "RFID-G7H8I9", assetId: null, frequency: "HF 13.56MHz", registeredOn: "2024-11-15", registeredBy: "Arjun Singh", status: "inactive" },
  { tagId: "RFID-J0K1L2", assetId: null, frequency: "UHF 915MHz", registeredOn: "2024-12-01", registeredBy: "Rohit Verma", status: "inactive" },
  { tagId: "RFID-M3N4O5", assetId: null, frequency: "HF 13.56MHz", registeredOn: "2024-12-05", registeredBy: "Priya Sharma", status: "inactive" },
  { tagId: "RFID-P6Q7R8", assetId: "WF-001", frequency: "UHF 915MHz", registeredOn: "2024-11-20", registeredBy: "Rohit Verma", status: "active" },
  { tagId: "RFID-S9T0U1", assetId: "WF-002", frequency: "UHF 915MHz", registeredOn: "2024-11-22", registeredBy: "Arjun Singh", status: "active" },
  { tagId: "RFID-V2W3X4", assetId: null, frequency: "HF 13.56MHz", registeredOn: "2024-12-10", registeredBy: "Priya Sharma", status: "inactive" },
  { tagId: "RFID-Y5Z6A7", assetId: "MF-001", frequency: "UHF 915MHz", registeredOn: "2024-11-18", registeredBy: "Rohit Verma", status: "active" },
  { tagId: "RFID-B8C9D0", assetId: "MF-002", frequency: "UHF 915MHz", registeredOn: "2024-12-03", registeredBy: "Arjun Singh", status: "active" },
  { tagId: "RFID-E1F2G3", assetId: null, frequency: "HF 13.56MHz", registeredOn: "2024-12-08", registeredBy: "Priya Sharma", status: "inactive" },
];

export const SCAN_LOGS = [
  { id: "LOG-0001", tagId: "RFID-A1B2C3", assetId: "CR-001", location: "Warehouse A - Zone 1", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T09:12:34", action: "check_in", reader: "READER-01" },
  { id: "LOG-0002", tagId: "RFID-P6Q7R8", assetId: "WF-001", location: "Production Floor - Bay 3", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-15T09:45:10", action: "scan", reader: "READER-02" },
  { id: "LOG-0003", tagId: "RFID-Y5Z6A7", assetId: "MF-001", location: "Warehouse B - Zone 2", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T10:05:22", action: "check_out", reader: "READER-03" },
  { id: "LOG-0004", tagId: "RFID-D4E5F6", assetId: "CR-002", location: "Quality Check Area", scannedBy: "Arjun Singh", role: "staff", timestamp: "2025-01-15T10:30:55", action: "scan", reader: "READER-01" },
  { id: "LOG-0005", tagId: "RFID-S9T0U1", assetId: "WF-002", location: "Dispatch Area", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-15T11:00:14", action: "check_out", reader: "READER-04" },
  { id: "LOG-0006", tagId: "RFID-B8C9D0", assetId: "MF-002", location: "Warehouse A - Zone 3", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T11:22:47", action: "check_in", reader: "READER-02" },
  { id: "LOG-0007", tagId: "RFID-A1B2C3", assetId: "CR-001", location: "Production Floor - Bay 1", scannedBy: "Arjun Singh", role: "staff", timestamp: "2025-01-15T12:05:33", action: "scan", reader: "READER-01" },
  { id: "LOG-0008", tagId: "RFID-J0K1L2", assetId: "CR-004", location: "Warehouse B - Zone 1", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-15T13:15:09", action: "check_in", reader: "READER-03" },
  { id: "LOG-0009", tagId: "RFID-V2W3X4", assetId: "WF-003", location: "Maintenance Bay", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T13:45:21", action: "scan", reader: "READER-02" },
  { id: "LOG-0010", tagId: "RFID-Y5Z6A7", assetId: "MF-001", location: "Production Floor - Bay 2", scannedBy: "Arjun Singh", role: "staff", timestamp: "2025-01-15T14:10:50", action: "check_in", reader: "READER-01" },
  { id: "LOG-0011", tagId: "RFID-P6Q7R8", assetId: "WF-001", location: "Warehouse A - Zone 2", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-15T14:35:18", action: "check_out", reader: "READER-04" },
  { id: "LOG-0012", tagId: "RFID-B8C9D0", assetId: "MF-002", location: "Quality Check Area", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T15:02:44", action: "scan", reader: "READER-02" },
  { id: "LOG-0013", tagId: "RFID-D4E5F6", assetId: "CR-002", location: "Dispatch Area", scannedBy: "Arjun Singh", role: "staff", timestamp: "2025-01-15T15:30:07", action: "check_out", reader: "READER-03" },
  { id: "LOG-0014", tagId: "RFID-S9T0U1", assetId: "WF-002", location: "Warehouse B - Zone 3", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-15T16:00:29", action: "check_in", reader: "READER-01" },
  { id: "LOG-0015", tagId: "RFID-A1B2C3", assetId: "CR-001", location: "Warehouse A - Zone 1", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-15T16:25:55", action: "check_out", reader: "READER-04" },
  { id: "LOG-0016", tagId: "RFID-Y5Z6A7", assetId: "MF-001", location: "Dispatch Area", scannedBy: "Arjun Singh", role: "admin", timestamp: "2025-01-16T08:30:00", action: "check_out", reader: "READER-01" },
  { id: "LOG-0017", tagId: "RFID-J0K1L2", assetId: "CR-004", location: "Quality Check Area", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-16T09:10:15", action: "scan", reader: "READER-02" },
  { id: "LOG-0018", tagId: "RFID-V2W3X4", assetId: "WF-003", location: "Warehouse A - Zone 1", scannedBy: "Rohit Verma", role: "staff", timestamp: "2025-01-16T10:05:42", action: "check_in", reader: "READER-03" },
  { id: "LOG-0019", tagId: "RFID-B8C9D0", assetId: "MF-002", location: "Production Floor - Bay 3", scannedBy: "Arjun Singh", role: "admin", timestamp: "2025-01-16T11:20:33", action: "scan", reader: "READER-01" },
  { id: "LOG-0020", tagId: "RFID-P6Q7R8", assetId: "WF-001", location: "Dispatch Area", scannedBy: "Priya Sharma", role: "staff", timestamp: "2025-01-16T12:45:08", action: "check_out", reader: "READER-04" },
];

export const USERS = [
  { id: "USR-001", name: "Arjun Singh", role: "admin", email: "arjun@rfidtrack.in", department: "Management", lastLogin: "2025-01-16T11:00:00" },
  { id: "USR-002", name: "Priya Sharma", role: "staff", email: "priya@rfidtrack.in", department: "Warehouse", lastLogin: "2025-01-16T12:30:00" },
  { id: "USR-003", name: "Rohit Verma", role: "staff", email: "rohit@rfidtrack.in", department: "Production", lastLogin: "2025-01-16T10:15:00" },
];

export const READERS = [
  { id: "READER-01", name: "Entry Gate Reader", location: "Warehouse A - Main Gate", model: "Zebra FX9600", status: "online", lastSeen: "2025-01-16T12:45:00" },
  { id: "READER-02", name: "Production Scanner", location: "Production Floor", model: "Impinj R700", status: "online", lastSeen: "2025-01-16T12:40:00" },
  { id: "READER-03", name: "Warehouse B Reader", location: "Warehouse B - Entry", model: "Zebra FX9600", status: "online", lastSeen: "2025-01-16T12:42:00" },
  { id: "READER-04", name: "Dispatch Reader", location: "Dispatch Area", model: "Impinj R700", status: "offline", lastSeen: "2025-01-16T08:20:00" },
];

export const LOCATIONS = [
  "Warehouse A - Zone 1", "Warehouse A - Zone 2", "Warehouse A - Zone 3",
  "Production Floor - Bay 1", "Production Floor - Bay 2", "Production Floor - Bay 3",
  "Quality Check Area", "Dispatch Area", "Maintenance Bay"
];

export const CREDENTIALS = {
  admin: { username: "admin", password: "admin123", userId: "USR-001" },
  staff: { username: "staff", password: "staff123", userId: "USR-002" },
};
