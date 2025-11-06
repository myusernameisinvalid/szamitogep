import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const iconMap = {
  'Processzor': 'cpu',
  'Memória': 'memory',
  'Alaplap': 'motherboard',
  'Táp': 'plug',
  'SSD': 'hdd',
  'GPU': 'gpu-card',
};

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  const icon = iconMap[name] || 'box';
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-header d-flex align-items-center">
        <i className={`bi bi-${icon} me-2`} style={{fontSize: '1.5rem'}}></i>
        <h5 className="mb-0">{name}</h5>
      </div>
      <div className="card-body">
        <div className="d-flex flex-wrap gap-2">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => onSelect(option)}
              className={`btn ${selectedOption?.name === option.name ? 'btn-success' : 'btn-outline-secondary'}`}
            >
              {option.name} <span className="badge bg-info ms-2">{option.price} HUF</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);
  const [motherboard, setMotherboard] = useState(null);
  const [psu, setPsu] = useState(null);
  const [ssd, setSsd] = useState(null);
  const [gpu, setGpu] = useState(null);

  const processors = [
    { name: 'Intel i5', price: 50000 },
    { name: 'Intel i7', price: 75000 },
  ];
 
  const memories = [
    { name: '8GB RAM', price: 12000 },
    { name: '16GB RAM', price: 25000 },
  ];

  const motherboards = [
    { name: 'ASUS Prime', price: 35000 },
    { name: 'MSI B450', price: 40000 },
    { name: 'Gigabyte Z490', price: 55000 },
  ];
  const psus = [
    { name: 'Corsair 550W', price: 18000 },
    { name: 'Cooler Master 650W', price: 22000 },
    { name: 'Be Quiet! 750W', price: 27000 },
  ];
  const ssds = [
    { name: 'Kingston 240GB', price: 12000 },
    { name: 'Samsung 500GB', price: 22000 },
    { name: 'WD Blue 1TB', price: 35000 },
  ];
  const gpus = [
    { name: 'NVIDIA GTX 1650', price: 65000 },
    { name: 'AMD RX 6600', price: 95000 },
    { name: 'NVIDIA RTX 3060', price: 150000 },
  ];

  const totalPrice = (processor?.price || 0) + (memory?.price || 0) + (motherboard?.price || 0) + (psu?.price || 0) + (ssd?.price || 0) + (gpu?.price || 0);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Számítógép összeszerelő app</h2>
      <ComponentSelector
        name="Processzor"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <ComponentSelector
        name="Memória"
        options={memories}
        selectedOption={memory}
        onSelect={setMemory}
      />
      <ComponentSelector
        name="Alaplap"
        options={motherboards}
        selectedOption={motherboard}
        onSelect={setMotherboard}
      />
      <ComponentSelector
        name="Táp"
        options={psus}
        selectedOption={psu}
        onSelect={setPsu}
      />
      <ComponentSelector
        name="SSD"
        options={ssds}
        selectedOption={ssd}
        onSelect={setSsd}
      />
      <ComponentSelector
        name="GPU"
        options={gpus}
        selectedOption={gpu}
        onSelect={setGpu}
      />
      <h3 className="mt-4">Teljes ár: {totalPrice} HUF</h3>
    </div>
  );
};

export default App;