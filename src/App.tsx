import React, { useState, useEffect } from 'react';
import { Smartphone, Zap, Flame, Wifi, Droplets, Plus, Trash2, Calculator, Download, FileText } from 'lucide-react';

interface ServiceData {
  amount: string;
  provider: string;
}

interface SmartphoneData extends ServiceData {
  id: string;
  label: string;
}

interface ComparisonData {
  smartphones: SmartphoneData[];
  electricity: ServiceData;
  gas: ServiceData;
  internet: ServiceData;
  water: ServiceData;
}

const PROVIDERS = {
  smartphone: [
    'ペンギンモバイル', 'ユーミーモバイル'
  ],
  electricity: [
    'ペンギンでんき', '継続利用'
  ],
  gas: [
    'ペンギンガス', '継続利用'
  ],
  internet: [
    '新ペンギンひかり', '継続利用'
  ],
  water: [
    'アクアドーレ', '継続利用'
  ]
};

const WATER_PRICES = ['3,980', '4,980'];

function App() {
  const [current, setCurrent] = useState<ComparisonData>({
    smartphones: [{ id: '1', label: '1台目', amount: '', provider: '' }],
    electricity: { amount: '', provider: '' },
    gas: { amount: '', provider: '' },
    internet: { amount: '', provider: '' },
    water: { amount: '', provider: '' }
  });

  const [after, setAfter] = useState<ComparisonData>({
    smartphones: [{ id: '1', label: '1台目', amount: '', provider: '' }],
    electricity: { amount: '', provider: '' },
    gas: { amount: '', provider: '' },
    internet: { amount: '', provider: '' },
    water: { amount: '', provider: '' }
  });

  const calculateTotal = (data: ComparisonData) => {
    const smartphoneTotal = data.smartphones.reduce((sum, phone) => 
      sum + (parseFloat(phone.amount) || 0), 0);
    const electricityAmount = parseFloat(data.electricity.amount) || 0;
    const gasAmount = parseFloat(data.gas.amount) || 0;
    const internetAmount = parseFloat(data.internet.amount) || 0;
    const waterAmount = parseFloat(data.water.amount) || 0;
    
    return smartphoneTotal + electricityAmount + gasAmount + internetAmount + waterAmount;
  };

  const currentTotal = calculateTotal(current);
  const afterTotal = calculateTotal(after);
  const savings = currentTotal - afterTotal;

  const addSmartphone = (type: 'current' | 'after') => {
    const data = type === 'current' ? current : after;
    const setData = type === 'current' ? setCurrent : setAfter;
    
    const newId = String(data.smartphones.length + 1);
    const newPhone = {
      id: newId,
      label: `${data.smartphones.length + 1}台目`,
      amount: '',
      provider: ''
    };
    
    setData({
      ...data,
      smartphones: [...data.smartphones, newPhone]
    });
  };

  const removeSmartphone = (type: 'current' | 'after', id: string) => {
    const data = type === 'current' ? current : after;
    const setData = type === 'current' ? setCurrent : setAfter;
    
    if (data.smartphones.length <= 1) return;
    
    setData({
      ...data,
      smartphones: data.smartphones.filter(phone => phone.id !== id)
    });
  };

  const updateSmartphone = (type: 'current' | 'after', id: string, field: 'amount' | 'provider', value: string) => {
    const data = type === 'current' ? current : after;
    const setData = type === 'current' ? setCurrent : setAfter;
    
    setData({
      ...data,
      smartphones: data.smartphones.map(phone =>
        phone.id === id ? { ...phone, [field]: value } : phone
      )
    });
  };

  const updateService = (type: 'current' | 'after', service: keyof Omit<ComparisonData, 'smartphones'>, field: 'amount' | 'provider', value: string) => {
    const data = type === 'current' ? current : after;
    const setData = type === 'current' ? setCurrent : setAfter;
    
    setData({
      ...data,
      [service]: {
        ...(data[service] as ServiceData),
        [field]: value
      }
    });
  };

  const exportToPDF = () => {
    alert('PDF出力機能は実装予定です');
  };

  const exportToSlides = () => {
    alert('Googleスライド出力機能は実装予定です');
  };

  const ServiceCard = ({ 
    title, 
    icon: Icon, 
    type, 
    service, 
    data, 
    onUpdate 
  }: {
    title: string;
    icon: any;
    type: 'current' | 'after';
    service: keyof Omit<ComparisonData, 'smartphones'>;
    data: ServiceData;
    onUpdate: (field: 'amount' | 'provider', value: string) => void;
  }) => (
    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={20} className="text-pink-500" />
        <h3 className="font-medium text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3">
        {type === 'after' && (
          <div>
            <label className="block text-sm text-gray-600 mb-1">プロバイダ・会社</label>
            <select
              value={data.provider}
              onChange={(e) => onUpdate('provider', e.target.value)}
              className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
            >
              <option value="">選択してください</option>
              {PROVIDERS[service as keyof typeof PROVIDERS]?.map((provider) => (
                <option key={provider} value={provider}>{provider}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="block text-sm text-gray-600 mb-1">月額料金（円）</label>
          {service === 'water' && type === 'after' ? (
            <select
              value={data.amount}
              onChange={(e) => onUpdate('amount', e.target.value)}
              className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
            >
              <option value="">選択してください</option>
              {WATER_PRICES.map((price) => (
                <option key={price} value={price.replace(',', '')}>{price}円</option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={data.amount}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                onUpdate('amount', value);
              }}
              placeholder="0"
              className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
            />
          )}
        </div>
      </div>
    </div>
  );

  const SmartphoneCard = ({ 
    type, 
    phones, 
    onAdd, 
    onRemove, 
    onUpdate 
  }: {
    type: 'current' | 'after';
    phones: SmartphoneData[];
    onAdd: () => void;
    onRemove: (id: string) => void;
    onUpdate: (id: string, field: 'amount' | 'provider', value: string) => void;
  }) => (
    <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Smartphone size={20} className="text-pink-500" />
          <h3 className="font-medium text-gray-800">スマホ代</h3>
        </div>
        {type === 'after' && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1 px-3 py-1 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
          >
            <Plus size={16} />
            <span className="text-sm">追加</span>
          </button>
        )}
      </div>
      <div className="space-y-4">
        {phones.map((phone) => (
          <div key={phone.id} className="border border-gray-100 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{phone.label}</span>
              {phones.length > 1 && type === 'after' && (
                <button
                  onClick={() => onRemove(phone.id)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
            <div className="space-y-2">
              {type === 'after' && (
                <select
                  value={phone.provider}
                  onChange={(e) => onUpdate(phone.id, 'provider', e.target.value)}
                  className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
                >
                  <option value="">キャリア選択</option>
                  {PROVIDERS.smartphone.map((provider) => (
                    <option key={provider} value={provider}>{provider}</option>
                  ))}
                </select>
              )}
              <input
                type="text"
                value={phone.amount}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, '');
                  onUpdate(phone.id, 'amount', value);
                }}
                placeholder="月額料金"
                className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            💰 家計費用比較シミュレーター
          </h1>
          <p className="text-gray-600">
            現在の料金と切り替え後の料金を比較して、節約額をシミュレーションしましょう
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* 現在の料金 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-pink-400 to-pink-500 text-white p-4 rounded-xl shadow-lg">
              <h2 className="text-xl font-bold flex items-center gap-2">
                📊 現在の料金
              </h2>
            </div>
            
            <SmartphoneCard
              type="current"
              phones={current.smartphones}
              onAdd={() => {}}
              onRemove={() => {}}
              onUpdate={(id, field, value) => updateSmartphone('current', id, field, value)}
            />
            
            <ServiceCard
              title="電気代"
              icon={Zap}
              type="current"
              service="electricity"
              data={current.electricity}
              onUpdate={(field, value) => updateService('current', 'electricity', field, value)}
            />
            
            <ServiceCard
              title="ガス代"
              icon={Flame}
              type="current"
              service="gas"
              data={current.gas}
              onUpdate={(field, value) => updateService('current', 'gas', field, value)}
            />
            
            <ServiceCard
              title="光回線代"
              icon={Wifi}
              type="current"
              service="internet"
              data={current.internet}
              onUpdate={(field, value) => updateService('current', 'internet', field, value)}
            />
            
            <ServiceCard
              title="ウォーターサーバー代"
              icon={Droplets}
              type="current"
              service="water"
              data={current.water}
              onUpdate={(field, value) => updateService('current', 'water', field, value)}
            />
          </div>

          {/* 切り替え後の料金 */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-400 to-blue-500 text-white p-4 rounded-xl shadow-lg">
              <h2 className="text-xl font-bold flex items-center gap-2">
                🌟 切り替え後の料金
              </h2>
            </div>
            
            <SmartphoneCard
              type="after"
              phones={after.smartphones}
              onAdd={() => addSmartphone('after')}
              onRemove={(id) => removeSmartphone('after', id)}
              onUpdate={(id, field, value) => updateSmartphone('after', id, field, value)}
            />
            
            <ServiceCard
              title="電気代"
              icon={Zap}
              type="after"
              service="electricity"
              data={after.electricity}
              onUpdate={(field, value) => updateService('after', 'electricity', field, value)}
            />
            
            <ServiceCard
              title="ガス代"
              icon={Flame}
              type="after"
              service="gas"
              data={after.gas}
              onUpdate={(field, value) => updateService('after', 'gas', field, value)}
            />
            
            <ServiceCard
              title="光回線代"
              icon={Wifi}
              type="after"
              service="internet"
              data={after.internet}
              onUpdate={(field, value) => updateService('after', 'internet', field, value)}
            />
            
            <ServiceCard
              title="ウォーターサーバー代"
              icon={Droplets}
              type="after"
              service="water"
              data={after.water}
              onUpdate={(field, value) => updateService('after', 'water', field, value)}
            />
          </div>
        </div>

        {/* 結果表示 */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Calculator size={24} className="text-green-500" />
            <h2 className="text-2xl font-bold text-gray-800">シミュレーション結果</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-pink-50 rounded-xl p-6 text-center">
              <p className="text-pink-600 font-medium mb-2">現在の合計</p>
              <p className="text-4xl font-bold text-pink-600">
                ¥{currentTotal.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">/ 月</p>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <p className="text-blue-600 font-medium mb-2">切り替え後合計</p>
              <p className="text-4xl font-bold text-blue-600">
                ¥{afterTotal.toLocaleString()}
              </p>
              <p className="text-sm text-gray-500">/ 月</p>
            </div>
          </div>
          
          {/* 節約額の大きな表示 */}
          <div className="mb-6">
            <div className={`${savings >= 0 ? 'bg-gradient-to-r from-green-400 to-green-500' : 'bg-gradient-to-r from-red-400 to-red-500'} rounded-2xl p-8 text-center text-white shadow-lg`}>
              <h3 className="text-2xl font-bold mb-4">
                {savings >= 0 ? '🎉 節約できる金額' : '⚠️ 増加する金額'}
              </h3>
              <div className="text-6xl font-bold mb-2">
                ¥{Math.abs(savings).toLocaleString()}
              </div>
              <p className="text-xl opacity-90 mb-4">/ 月</p>
              
              {/* 期間別差額表示 */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <p className="text-sm opacity-80 mb-1">1ヶ月</p>
                  <p className="text-xl font-bold">
                    {savings >= 0 ? '-' : '+'}¥{Math.abs(savings).toLocaleString()}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <p className="text-sm opacity-80 mb-1">1年間</p>
                  <p className="text-xl font-bold">
                    {savings >= 0 ? '-' : '+'}¥{Math.abs(savings * 12).toLocaleString()}
                  </p>
                </div>
                <div className="bg-white bg-opacity-20 rounded-xl p-4">
                  <p className="text-sm opacity-80 mb-1">6年間</p>
                  <p className="text-xl font-bold">
                    {savings >= 0 ? '-' : '+'}¥{Math.abs(savings * 72).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* サービス別比較グラフ */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">サービス別料金比較</h3>
            <div className="space-y-4">
              {/* スマホ代 */}
              <div className="flex items-center gap-4">
                <div className="w-20 text-sm text-gray-600 flex items-center gap-1">
                  <Smartphone size={16} className="text-pink-500" />
                  スマホ
                </div>
                <div className="flex-1 flex gap-2 items-center">
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-pink-400 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${currentTotal > 0 ? (current.smartphones.reduce((sum, phone) => sum + (parseFloat(phone.amount) || 0), 0) / currentTotal) * 100 : 0}%` }}
                    >
                      ¥{current.smartphones.reduce((sum, phone) => sum + (parseFloat(phone.amount) || 0), 0).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-pink-500 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${afterTotal > 0 ? (after.smartphones.reduce((sum, phone) => sum + (parseFloat(phone.amount) || 0), 0) / afterTotal) * 100 : 0}%` }}
                    >
                      ¥{after.smartphones.reduce((sum, phone) => sum + (parseFloat(phone.amount) || 0), 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 電気代 */}
              <div className="flex items-center gap-4">
                <div className="w-20 text-sm text-gray-600 flex items-center gap-1">
                  <Zap size={16} className="text-yellow-500" />
                  電気
                </div>
                <div className="flex-1 flex gap-2 items-center">
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-yellow-400 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${currentTotal > 0 ? ((parseFloat(current.electricity.amount) || 0) / currentTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(current.electricity.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-yellow-500 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${afterTotal > 0 ? ((parseFloat(after.electricity.amount) || 0) / afterTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(after.electricity.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* ガス代 */}
              <div className="flex items-center gap-4">
                <div className="w-20 text-sm text-gray-600 flex items-center gap-1">
                  <Flame size={16} className="text-orange-500" />
                  ガス
                </div>
                <div className="flex-1 flex gap-2 items-center">
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-orange-400 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${currentTotal > 0 ? ((parseFloat(current.gas.amount) || 0) / currentTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(current.gas.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-orange-500 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${afterTotal > 0 ? ((parseFloat(after.gas.amount) || 0) / afterTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(after.gas.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 光回線代 */}
              <div className="flex items-center gap-4">
                <div className="w-20 text-sm text-gray-600 flex items-center gap-1">
                  <Wifi size={16} className="text-blue-500" />
                  光回線
                </div>
                <div className="flex-1 flex gap-2 items-center">
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-blue-400 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${currentTotal > 0 ? ((parseFloat(current.internet.amount) || 0) / currentTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(current.internet.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-blue-500 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${afterTotal > 0 ? ((parseFloat(after.internet.amount) || 0) / afterTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(after.internet.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* ウォーターサーバー代 */}
              <div className="flex items-center gap-4">
                <div className="w-20 text-sm text-gray-600 flex items-center gap-1">
                  <Droplets size={16} className="text-cyan-500" />
                  ウォーター
                </div>
                <div className="flex-1 flex gap-2 items-center">
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-cyan-400 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${currentTotal > 0 ? ((parseFloat(current.water.amount) || 0) / currentTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(current.water.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                  <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden">
                    <div 
                      className="bg-cyan-500 h-8 flex items-center justify-end pr-2 text-white text-sm font-medium transition-all duration-500"
                      style={{ width: `${afterTotal > 0 ? ((parseFloat(after.water.amount) || 0) / afterTotal) * 100 : 0}%` }}
                    >
                      ¥{(parseFloat(after.water.amount) || 0).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 出力ボタン */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
            >
              <FileText size={20} />
              PDF出力
            </button>
            <button
              onClick={exportToSlides}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-md"
            >
              <Download size={20} />
              Googleスライド出力
            </button>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>※ 料金は税込み価格で入力してください</p>
          <p>※ シミュレーション結果は目安であり、実際の料金とは異なる場合があります</p>
        </div>
      </div>
    </div>
  );
}

export default App;