import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import './global.css';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home'); 

  return (
    <SafeAreaView className="flex-1 bg-page">
      <View className="flex-1">
        {currentTab === 'home' && <HomeTab />}
        {currentTab === 'timeline' && <TimelineTab />}
        {currentTab === 'tasks' && <TaskTab />}
        {currentTab === 'messages' && <MessageTab />}
        {currentTab === 'profile' && <Placeholder title="我的" />}
      </View>

      {/* 底部导航栏 */}
      <View className="flex-row justify-around bg-card border-t border-border py-2 pb-5">
        <TabIcon name="首页" icon="🏠" isActive={currentTab === 'home'} onPress={() => setCurrentTab('home')} />
        <TabIcon name="健康时间轴" icon="🕒" isActive={currentTab === 'timeline'} onPress={() => setCurrentTab('timeline')} />
        <TabIcon name="任务" icon="✅" isActive={currentTab === 'tasks'} onPress={() => setCurrentTab('tasks')} />
        <TabIcon name="消息" icon="💬" isActive={currentTab === 'messages'} onPress={() => setCurrentTab('messages')} hasBadge={true} />
        <TabIcon name="我的" icon="👤" isActive={currentTab === 'profile'} onPress={() => setCurrentTab('profile')} />
      </View>
    </SafeAreaView>
  );
}

function TabIcon({ name, icon, isActive, onPress, hasBadge }) {
  return (
    <TouchableOpacity onPress={onPress} className="items-center justify-center w-16 relative">
      <Text className={`text-xl ${isActive ? 'opacity-100' : 'opacity-40'}`}>{icon}</Text>
      <Text className={`text-[10px] mt-1 font-bold ${isActive ? 'text-primary' : 'text-text-muted'}`}>
        {name}
      </Text>
      {hasBadge && (
        <View className="absolute top-0 right-2 bg-danger w-4 h-4 rounded-full items-center justify-center">
          <Text className="text-white text-[9px] font-bold">2</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ==========================================
// 1. 首页
// ==========================================
function HomeTab() {
  return (
    <ScrollView className="p-4 flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
      <Text className="text-2xl font-bold text-text-primary mb-4">CareSync 驾驶舱</Text>
      
      <View className="bg-card p-4 rounded-2xl border border-border shadow-sm mb-4 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="w-12 h-12 bg-primary-bg rounded-full items-center justify-center mr-3">
            <Text className="text-2xl">👴</Text>
          </View>
          <View>
            <Text className="text-lg font-bold text-text-primary">张老先生 <Text className="text-sm font-normal text-text-secondary">88岁</Text></Text>
            <View className="flex-row items-center mt-1">
              <View className="w-2 h-2 rounded-full bg-warning mr-1"></View>
              <Text className="text-xs text-warning font-bold">术前准备中</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity className="bg-primary-bg px-3 py-1 rounded-full">
          <Text className="text-primary text-xs font-bold">查看档案</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-between mb-4">
        <View className="bg-card w-[48%] p-4 rounded-2xl border border-border shadow-sm">
          <View className="flex-row items-center mb-2">
            <View className="w-6 h-6 bg-danger-bg rounded-md items-center justify-center mr-2">
              <Text className="text-danger text-xs">🚨</Text>
            </View>
            <Text className="text-xs font-bold text-text-secondary">最新检查(12/7)</Text>
          </View>
          <Text className="text-xs text-text-muted mb-1">腹部 MRI 增强</Text>
          <View className="flex-row items-baseline mb-1">
            <Text className="text-xl font-bold text-danger mr-1">7.9</Text>
            <Text className="text-[10px] text-text-muted">cm (增大)</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-[10px] text-danger bg-danger-bg px-2 py-0.5 rounded-full font-bold">新增 S7 结节</Text>
          </View>
        </View>

        <View className="bg-warning-bg w-[48%] p-4 rounded-2xl border border-warning/20 shadow-sm">
          <View className="flex-row items-center mb-2">
            <View className="w-6 h-6 bg-warning/20 rounded-md items-center justify-center mr-2">
              <Text className="text-warning text-xs">⚠️</Text>
            </View>
            <Text className="text-xs font-bold text-warning">重要事项</Text>
          </View>
          <Text className="text-base font-bold text-text-primary mt-2">明日住院</Text>
          <Text className="text-sm text-text-body mt-1">准备第三次介入</Text>
        </View>
      </View>

      <View className="bg-card p-4 rounded-2xl border border-border shadow-sm mb-4">
        <View className="flex-row justify-between items-center mb-3">
          <View className="flex-row items-center">
            <Text className="text-warning mr-2">📋</Text>
            <Text className="font-bold text-text-primary">今日照护任务</Text>
          </View>
          <TouchableOpacity><Text className="text-primary text-xs font-bold">全部任务 &gt;</Text></TouchableOpacity>
        </View>
        
        <View className="flex-row justify-between items-center py-2 border-b border-border">
          <View className="flex-row items-center flex-1">
            <View className="w-4 h-4 border-2 border-border rounded-full mr-2"></View>
            <View>
              <Text className="text-sm font-bold text-text-primary">陪同办理住院手续</Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-[10px] bg-danger-bg text-danger px-2 py-0.5 rounded mr-2">紧急</Text>
                <Text className="text-[10px] text-text-muted">明早 8:00</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity className="bg-primary px-4 py-1.5 rounded-lg">
            <Text className="text-white text-xs font-bold">认领</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-row justify-between items-center py-3">
          <View className="flex-row items-center flex-1">
            <View className="w-4 h-4 border-2 border-border rounded-full mr-2"></View>
            <View>
              <Text className="text-sm font-bold text-text-primary">准备明日软烂饮食</Text>
              <Text className="text-[10px] text-text-muted mt-1">瘦肉粥、蒸蛋羹</Text>
            </View>
          </View>
          <TouchableOpacity className="bg-primary px-4 py-1.5 rounded-lg">
            <Text className="text-white text-xs font-bold">认领</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

// ==========================================
// 2. 健康时间轴 (完美版)
// ==========================================
function TimelineTab() {
  return (
    <View className="flex-1 bg-page w-full overflow-hidden">
      <View className="bg-card px-4 pt-4 pb-3 border-b border-border shadow-sm flex-row justify-between items-center w-full">
        <View className="flex-row items-center flex-1">
          <View className="w-14 h-14 bg-primary-bg rounded-full items-center justify-center mr-3 flex-shrink-0">
            <Text className="text-3xl">👴</Text>
          </View>
          <View className="flex-1">
            <Text className="text-xl font-bold text-text-primary">张老先生</Text>
            <Text className="text-sm text-text-secondary mt-1">88岁 · 男 | 肝癌综合治疗后</Text>
          </View>
        </View>
        <TouchableOpacity className="bg-primary-bg px-3 py-1.5 rounded-full flex-shrink-0">
          <Text className="text-primary text-xs font-bold">查看档案 &gt;</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-card py-3 border-b border-border w-full overflow-hidden">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          <View className="h-8 bg-primary px-4 rounded-full justify-center mr-3">
            <Text className="text-white text-sm font-bold">全部</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center mr-3 border border-border flex-row items-center">
            <Text className="mr-1 text-sm">🧪</Text>
            <Text className="text-text-secondary text-sm font-bold">检查报告</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center mr-3 border border-border flex-row items-center">
            <Text className="mr-1 text-sm">🩺</Text>
            <Text className="text-text-secondary text-sm font-bold">就诊记录</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center border border-border flex-row items-center">
            <Text className="mr-1 text-sm">💊</Text>
            <Text className="text-text-secondary text-sm font-bold">用药记录</Text>
          </View>
        </ScrollView>
      </View>

      <ScrollView className="flex-1 w-full" contentContainerStyle={{ padding: 16 }}>
        {/* 事件1 */}
        <View className="flex-row w-full mb-4">
          <View className="w-8 items-center mr-2 flex-shrink-0">
             <View className="w-3 h-3 bg-primary rounded-full z-10 mt-4"></View>
             <View className="w-0.5 bg-border flex-1 mt-1"></View>
          </View>
          <View className="flex-1">
            <Text className="text-xs text-text-muted font-bold mb-2">12月8日 周二 10:00</Text>
            <View className="bg-card p-4 rounded-2xl border border-border shadow-sm" style={{ width: '100%' }}>
              <View className="flex-row justify-between items-center mb-2">
                <View className="flex-row items-center flex-1">
                  <View className="w-8 h-8 bg-success-light rounded-lg items-center justify-center mr-2 flex-shrink-0">
                    <Text className="text-success">🩺</Text>
                  </View>
                  <Text className="text-base font-bold text-text-primary">门诊就诊</Text>
                </View>
                <View className="bg-success-bg px-2 py-0.5 rounded flex-shrink-0">
                  <Text className="text-success text-[10px] font-bold">已归档</Text>
                </View>
              </View>
              <Text className="text-sm text-text-body leading-relaxed" style={{ flexWrap: 'wrap' }}>肿瘤科 · 廖轲主任门诊，安排明日住院进行第三次介入。</Text>
            </View>
          </View>
        </View>

        {/* 事件2 */}
        <View className="flex-row w-full mb-4">
          <View className="w-8 items-center mr-2 flex-shrink-0">
             <View className="w-3 h-3 bg-danger rounded-full z-10 mt-4"></View>
             <View className="w-0.5 bg-border flex-1 mt-1"></View>
          </View>
          <View className="flex-1">
            <Text className="text-xs text-text-muted font-bold mb-2">12月7日 周一 10:14</Text>
            <View className="bg-card p-4 rounded-2xl border border-border shadow-sm" style={{ width: '100%' }}>
              <View className="flex-row justify-between items-center mb-2">
                <View className="flex-row items-center flex-1">
                  <View className="w-8 h-8 bg-primary-bg rounded-lg items-center justify-center mr-2 flex-shrink-0">
                    <Text className="text-primary">📄</Text>
                  </View>
                  <Text className="text-base font-bold text-text-primary">腹部MRI增强</Text>
                </View>
                <View className="bg-primary-bg px-2 py-0.5 rounded flex-shrink-0">
                  <Text className="text-primary text-[10px] font-bold">AI 已解读</Text>
                </View>
              </View>
              <View className="bg-page p-2 rounded-lg mt-1 border border-border/50" style={{ width: '100%' }}>
                <Text className="text-xs text-text-body leading-relaxed" style={{ flexWrap: 'wrap' }}>
                  <Text className="text-primary font-bold">✨ 摘要：</Text> 主病灶增大至7.9cm，新增S7段子灶。未见腹水及淋巴结转移。
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 事件3 */}
        <View className="flex-row w-full">
          <View className="w-8 items-center mr-2 flex-shrink-0">
             <View className="w-3 h-3 bg-danger rounded-full z-10 mt-4"></View>
          </View>
          <View className="flex-1">
            <Text className="text-xs text-text-muted font-bold mb-2">10月6日 周二 18:00</Text>
            <View className="bg-card p-4 rounded-2xl border border-border shadow-sm border-l-4 border-l-danger" style={{ width: '100%' }}>
              <View className="flex-row justify-between items-center mb-2">
                <View className="flex-row items-center flex-1">
                  <View className="w-8 h-8 bg-danger-bg rounded-lg items-center justify-center mr-2 flex-shrink-0">
                    <Text className="text-danger">🚨</Text>
                  </View>
                  <Text className="text-base font-bold text-text-primary">紧急急诊住院</Text>
                </View>
              </View>
              <Text className="text-sm text-text-body leading-relaxed" style={{ flexWrap: 'wrap' }}>突发急性药物性肝损伤，转氨酶飙升至1418。停用靶向药，开始保肝抢救。</Text>
            </View>
          </View>
        </View>
        
        {/* 底部占位撑开滚动 */}
        <View style={{ height: 120, width: '100%' }} />
      </ScrollView>
    </View>
  );
}

// ==========================================
// 3. 照护任务页
// ==========================================
function TaskTab() {
  return (
    <View className="flex-1 bg-page">
      <View className="bg-card px-4 py-3 border-b border-border shadow-sm flex-row justify-between items-center">
        <Text className="text-xl font-bold text-text-primary">照护任务</Text>
        <TouchableOpacity>
          <Text className="text-primary font-bold">+ 新建任务</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-card py-3 border-b border-border w-full overflow-hidden">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          <View className="h-8 bg-primary px-4 rounded-full justify-center mr-3">
            <Text className="text-white text-sm font-bold">全部 (5)</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center mr-3 border border-border">
            <Text className="text-text-secondary text-sm font-bold">待认领 (1)</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center mr-3 border border-border">
            <Text className="text-text-secondary text-sm font-bold">进行中 (2)</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center border border-border">
            <Text className="text-text-secondary text-sm font-bold">已完成 (2)</Text>
          </View>
        </ScrollView>
      </View>

      <ScrollView className="flex-1 p-4" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* 任务卡片1 */}
        <View className="bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-row items-center">
              <View className="bg-danger-bg px-2 py-0.5 rounded mr-2">
                 <Text className="text-danger text-xs font-bold">紧急</Text>
              </View>
              <Text className="text-xs text-text-muted">12月8日 周一 · 09:00</Text>
            </View>
          </View>
          <Text className="text-lg font-bold text-text-primary mb-1">陪同父亲复诊</Text>
          <Text className="text-sm text-text-body mb-3">请携带既往检查报告</Text>
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Text className="text-sm mr-1">👩</Text>
              <Text className="text-xs text-text-secondary">由 女儿 发布</Text>
            </View>
            <TouchableOpacity className="bg-primary px-6 py-1.5 rounded-lg">
              <Text className="text-white text-sm font-bold">认领</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 任务卡片2 */}
        <View className="bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-row items-center">
              <View className="bg-warning-bg px-2 py-0.5 rounded mr-2">
                 <Text className="text-warning text-xs font-bold">重要</Text>
              </View>
              <Text className="text-xs text-text-muted">12月10日 周三 · 全天</Text>
            </View>
          </View>
          <Text className="text-lg font-bold text-text-primary mb-1">购买低盐食品</Text>
          <Text className="text-sm text-text-body mb-3">建议：无糖燕麦、低钠盐</Text>
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Text className="text-sm mr-1">👦</Text>
              <Text className="text-xs text-text-secondary">由 儿子 发布</Text>
            </View>
            <TouchableOpacity className="bg-primary px-6 py-1.5 rounded-lg">
              <Text className="text-white text-sm font-bold">认领</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 任务卡片3 (已完成) */}
        <View className="bg-card p-4 rounded-2xl border border-border shadow-sm opacity-70">
          <View className="flex-row justify-between items-start mb-2">
            <View className="flex-row items-center">
              <View className="bg-page border border-border px-2 py-0.5 rounded mr-2">
                 <Text className="text-text-secondary text-xs font-bold">普通</Text>
              </View>
              <Text className="text-xs text-text-muted">12月12日 周五 · 08:00</Text>
            </View>
          </View>
          <Text className="text-lg font-bold text-text-muted line-through mb-1">测量血压并记录</Text>
          <Text className="text-sm text-text-muted mb-3">每天早晚各一次</Text>
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <Text className="text-sm mr-1">🧑</Text>
              <Text className="text-xs text-text-secondary">由 家庭管理员 发布</Text>
            </View>
            <View className="bg-success-bg px-4 py-1.5 rounded-lg">
              <Text className="text-success text-sm font-bold">✓ 已完成</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ==========================================
// 4. 消息页
// ==========================================
function MessageTab() {
  return (
    <View className="flex-1 bg-page">
      <View className="bg-card px-4 py-3 border-b border-border shadow-sm items-center relative">
        <Text className="text-xl font-bold text-text-primary">消息</Text>
        <TouchableOpacity className="absolute right-4 top-4">
           <Text className="text-2xl">🔔</Text>
        </TouchableOpacity>
      </View>

      <View className="bg-card py-3 border-b border-border w-full overflow-hidden">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          <View className="h-8 bg-primary px-4 rounded-full justify-center mr-3">
            <Text className="text-white text-sm font-bold">全部 (3)</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center mr-3 border border-border">
            <Text className="text-text-secondary text-sm font-bold">系统通知 (1)</Text>
          </View>
          <View className="h-8 bg-page px-4 rounded-full justify-center border border-border">
            <Text className="text-text-secondary text-sm font-bold">家庭消息 (2)</Text>
          </View>
        </ScrollView>
      </View>

      <ScrollView className="flex-1 p-4" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* 消息1 */}
        <View className="flex-row items-center bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="w-12 h-12 bg-primary-bg rounded-full items-center justify-center mr-3">
            <Text className="text-primary text-xl">📢</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row justify-between mb-1">
              <Text className="text-base font-bold text-text-primary">系统通知</Text>
              <Text className="text-xs text-text-muted">今天 09:15</Text>
            </View>
            <Text className="text-sm text-text-secondary" numberOfLines={1}>您的 AI 分析报告已完成，请查看...</Text>
          </View>
          <View className="w-2 h-2 bg-danger rounded-full ml-2"></View>
        </View>

        {/* 消息2 */}
        <View className="flex-row items-center bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="w-12 h-12 bg-border rounded-full items-center justify-center mr-3">
            <Text className="text-2xl">👩</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row justify-between mb-1">
              <Text className="text-base font-bold text-text-primary">女儿</Text>
              <Text className="text-xs text-text-muted">昨天 20:30</Text>
            </View>
            <Text className="text-sm text-text-secondary" numberOfLines={1}>妈妈今天心情不错 😊</Text>
          </View>
          <View className="bg-danger w-5 h-5 rounded-full items-center justify-center ml-2">
             <Text className="text-white text-xs font-bold">1</Text>
          </View>
        </View>

        {/* 消息3 */}
        <View className="flex-row items-center bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="w-12 h-12 bg-success-bg rounded-full items-center justify-center mr-3">
            <Text className="text-success text-xl">✅</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row justify-between mb-1">
              <Text className="text-base font-bold text-text-primary">任务提醒</Text>
              <Text className="text-xs text-text-muted">昨天 18:20</Text>
            </View>
            <Text className="text-sm text-text-secondary" numberOfLines={1}>您认领的任务「购买低盐食品」...</Text>
          </View>
        </View>

        {/* 消息4 */}
        <View className="flex-row items-center bg-card p-4 rounded-2xl border border-border shadow-sm mb-3">
          <View className="w-12 h-12 bg-border rounded-full items-center justify-center mr-3">
            <Text className="text-2xl">👦</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row justify-between mb-1">
              <Text className="text-base font-bold text-text-primary">儿子</Text>
              <Text className="text-xs text-text-muted">12月5日 16:40</Text>
            </View>
            <Text className="text-sm text-text-secondary" numberOfLines={1}>复查的医院已预约成功 ✨</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Placeholder({ title }) {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-xl font-bold text-text-secondary">{title} 页面开发中...</Text>
    </View>
  );
}