# TinyPal - System Design

## Component Architecture

### Core Components:
1. **Navigation**: Handles screen routing and home screen
2. **BottomSheet**: Reusable modal with animations
3. **Card**: Generic card component for different content types
4. **Chip**: Interactive chip for quick actions
5. **TinuChat**: AI chat interface within bottom sheet

### Screens:
1. **DidYouKnowScreen**: Educational parenting content
2. **FlashCardScreen**: Interactive learning cards

### API Integration:
- Service layer with error handling
- Mock data fallbacks for reliability
- Loading states and user feedback

### Design Principles:
- Component reusability
- Responsive design with Flexbox
- TypeScript for type safety
- Modern React patterns with hooks

### Responsive Features:
- Dynamic sizing based on content
- SafeAreaView for device compatibility
- Consistent typography and spacing
- Touch-friendly interface elements
