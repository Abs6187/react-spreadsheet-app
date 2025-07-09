import { useSpreadsheet } from './hooks/useSpreadsheet';
import { DataGrid } from './components/DataGrid';
import { TabBar } from './components/TabBar';

function App() {
  const {
    data,
    activeSheet,
    updateCell,
    addRow,
    addSheet,
    setActiveSheet,
  } = useSpreadsheet();

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-customGray-900 text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-customGray-400">WorkSpace &gt; Folder 2 &gt;</span>
          <h1 className="text-lg font-semibold">Spreadsheet 3</h1>
        </div>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search within sheet"
            className="bg-customGray-700 text-white text-sm px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex items-center space-x-2">
            <span className="text-sm">John Doe</span>
            <img src="https://via.placeholder.com/30" alt="User Avatar" className="w-8 h-8 rounded-full" />
          </div>
        </div>
      </header>

      <div className="bg-customGray-800 text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Tool bar</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Hide fields</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Sort</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Filter</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Cell view</span>
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Import</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Export</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md hover:bg-customGray-700">
            <span className="text-sm">Share</span>
          </button>
          <button className="flex items-center space-x-1 px-3 py-1 rounded-md bg-customGreen-500 hover:bg-customGreen-600">
            <span className="text-sm">New Action</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <DataGrid
          rows={activeSheet.rows}
          onUpdateCell={updateCell}
          onAddRow={addRow}
        />
        
        <TabBar
          sheets={data.sheets}
          activeSheetId={data.activeSheetId}
          onSheetSelect={setActiveSheet}
          onAddSheet={addSheet}
        />
      </div>
      <footer className="bg-customGray-900 text-white text-center py-2 text-xs">
        Developed by MAYANK DAS Bairagi
      </footer>
    </div>
  );
}

export default App;

