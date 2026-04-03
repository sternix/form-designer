const COMPONENT_DEFAULTS = {
	Button: {
		width: 100,
		height: 32,
		text: 'Button',
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		backgroundColor: '#e0e0e0',
		color: '#000000',
		borderRadius: 4,
		cursor: 'pointer'
	},
	Label: {
		width: 80,
		height: 24,
		text: 'Label',
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		color: '#000000',
		backgroundColor: 'transparent',
		fontWeight: 'normal',
		textAlign: 'left'
	},
	TextInput: {
		width: 180,
		height: 30,
		text: '',
		placeholder: 'Enter text...',
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		backgroundColor: '#ffffff',
		color: '#000000',
		borderColor: '#999999',
		borderRadius: 3,
		readOnly: false
	},
	Checkbox: {
		width: 140,
		height: 24,
		text: 'Checkbox',
		checked: false,
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		color: '#000000'
	},
	Panel: {
		width: 250,
		height: 180,
		text: 'Panel',
		enabled: true,
		visible: true,
		backgroundColor: '#f0f0f0',
		borderColor: '#cccccc',
		borderRadius: 4,
		fontSize: 13,
		fontFamily: 'sans-serif',
		color: '#333333'
	},
	Image: {
		width: 150,
		height: 150,
		src: '',
		alt: 'Image',
		enabled: true,
		visible: true,
		objectFit: 'contain',
		borderColor: '#cccccc',
		borderRadius: 0
	},
	ComboBox: {
		width: 160,
		height: 30,
		items: 'Item 1\nItem 2\nItem 3',
		selectedIndex: 0,
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		backgroundColor: '#ffffff',
		color: '#000000',
		borderColor: '#999999'
	},
	ListBox: {
		width: 160,
		height: 120,
		items: 'Item 1\nItem 2\nItem 3\nItem 4\nItem 5',
		selectedIndex: -1,
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		backgroundColor: '#ffffff',
		color: '#000000',
		borderColor: '#999999'
	},
	RadioButton: {
		width: 140,
		height: 24,
		text: 'RadioButton',
		checked: false,
		groupName: 'group1',
		enabled: true,
		visible: true,
		fontSize: 14,
		fontFamily: 'sans-serif',
		color: '#000000'
	},
	ProgressBar: {
		width: 200,
		height: 24,
		value: 50,
		min: 0,
		max: 100,
		enabled: true,
		visible: true,
		backgroundColor: '#e0e0e0',
		barColor: '#4caf50',
		borderRadius: 4
	}
};

const PROPERTY_TYPES = {
	text: 'string',
	placeholder: 'string',
	src: 'string',
	alt: 'string',
	items: 'multiline',
	groupName: 'string',
	checked: 'boolean',
	enabled: 'boolean',
	visible: 'boolean',
	readOnly: 'boolean',
	width: 'number',
	height: 'number',
	x: 'number',
	y: 'number',
	fontSize: 'number',
	borderRadius: 'number',
	selectedIndex: 'number',
	value: 'number',
	min: 'number',
	max: 'number',
	fontFamily: 'select:sans-serif,serif,monospace,cursive',
	fontWeight: 'select:normal,bold,lighter',
	textAlign: 'select:left,center,right',
	objectFit: 'select:contain,cover,fill,none,scale-down',
	cursor: 'select:default,pointer,text,move,not-allowed',
	backgroundColor: 'color',
	color: 'color',
	borderColor: 'color',
	barColor: 'color'
};

let _nextId = $state(1);
let _components = $state([]);
let _selectedIds = $state([]);
let _formProps = $state({
	name: 'Form1',
	width: 800,
	height: 600,
	backgroundColor: '#ffffff',
	gridSize: 8,
	showGrid: true,
	snapToGrid: false
});
let _clipboard = $state([]);
let _undoStack = $state([]);
let _redoStack = $state([]);

function saveUndoState() {
	_undoStack.push(JSON.stringify(_components));
	if (_undoStack.length > 50) _undoStack.shift();
	_redoStack = [];
}

export function undo() {
	if (_undoStack.length === 0) return;
	_redoStack.push(JSON.stringify(_components));
	_components = JSON.parse(_undoStack.pop());
	_selectedIds = [];
}

export function redo() {
	if (_redoStack.length === 0) return;
	_undoStack.push(JSON.stringify(_components));
	_components = JSON.parse(_redoStack.pop());
	_selectedIds = [];
}

export function getComponents() {
	return _components;
}

export function getSelectedIds() {
	return _selectedIds;
}

export function getFormProps() {
	return _formProps;
}

export function getSelectedComponents() {
	return _components.filter((c) => _selectedIds.includes(c.id));
}

export function getComponentDefaults() {
	return COMPONENT_DEFAULTS;
}

export function getPropertyTypes() {
	return PROPERTY_TYPES;
}

export function addComponent(type, x = 50, y = 50) {
	saveUndoState();
	const defaults = COMPONENT_DEFAULTS[type];
	if (!defaults) return;
	const comp = {
		id: _nextId++,
		type,
		name: `${type}${_nextId - 1}`,
		x,
		y,
		...JSON.parse(JSON.stringify(defaults))
	};
	_components.push(comp);
	_selectedIds = [comp.id];
	return comp;
}

export function selectComponent(id, multi = false) {
	if (multi) {
		if (_selectedIds.includes(id)) {
			_selectedIds = _selectedIds.filter((sid) => sid !== id);
		} else {
			_selectedIds = [..._selectedIds, id];
		}
	} else {
		_selectedIds = [id];
	}
}

export function clearSelection() {
	_selectedIds = [];
}

export function updateComponent(id, props) {
	saveUndoState();
	const idx = _components.findIndex((c) => c.id === id);
	if (idx !== -1) {
		_components[idx] = { ..._components[idx], ...props };
	}
}

export function updateComponentNoUndo(id, props) {
	const idx = _components.findIndex((c) => c.id === id);
	if (idx !== -1) {
		_components[idx] = { ..._components[idx], ...props };
	}
}

export function deleteSelected() {
	if (_selectedIds.length === 0) return;
	saveUndoState();
	_components = _components.filter((c) => !_selectedIds.includes(c.id));
	_selectedIds = [];
}

export function updateFormProps(props) {
	_formProps = { ..._formProps, ...props };
}

export function copySelected() {
	_clipboard = getSelectedComponents().map((c) => JSON.parse(JSON.stringify(c)));
}

export function paste() {
	if (_clipboard.length === 0) return;
	saveUndoState();
	const newIds = [];
	for (const c of _clipboard) {
		const comp = {
			...JSON.parse(JSON.stringify(c)),
			id: _nextId++,
			name: `${c.type}${_nextId - 1}`,
			x: c.x + 20,
			y: c.y + 20
		};
		_components.push(comp);
		newIds.push(comp.id);
	}
	_selectedIds = newIds;
}

export function bringToFront() {
	if (_selectedIds.length === 0) return;
	saveUndoState();
	const selected = _components.filter((c) => _selectedIds.includes(c.id));
	const rest = _components.filter((c) => !_selectedIds.includes(c.id));
	_components = [...rest, ...selected];
}

export function sendToBack() {
	if (_selectedIds.length === 0) return;
	saveUndoState();
	const selected = _components.filter((c) => _selectedIds.includes(c.id));
	const rest = _components.filter((c) => !_selectedIds.includes(c.id));
	_components = [...selected, ...rest];
}

export function exportToJSON() {
	return JSON.stringify(
		{
			form: _formProps,
			components: _components
		},
		null,
		2
	);
}

export function importFromJSON(json) {
	try {
		const data = JSON.parse(json);
		if (data.form) _formProps = { ..._formProps, ...data.form };
		if (data.components) {
			_components = data.components;
			const maxId = _components.reduce((max, c) => Math.max(max, c.id), 0);
			_nextId = maxId + 1;
		}
		_selectedIds = [];
		_undoStack = [];
		_redoStack = [];
		return true;
	} catch {
		return false;
	}
}

export function clearForm() {
	saveUndoState();
	_components = [];
	_selectedIds = [];
}

export function getUndoRedoState() {
	return {
		canUndo: _undoStack.length > 0,
		canRedo: _redoStack.length > 0
	};
}
