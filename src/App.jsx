import React from 'react'
import {Provider} from 'react-redux'
import Store from './redux/store'
import Counter from './redux/Components/Counter'
import ColorPreview from './redux/Components/ColorPreview'
import { store } from './reduxToolkit/Toolkitstore'
import Counter1 from './reduxToolkit/toolkitComponents/Counter1'
import ZCounter from './Zustand/ZCounter'
import ZCounter2 from './Zustand/ZCounter2'
import ZColor from './Zustand/color/ZColor1'

function App() {
  return (
    <>
      {/* <Provider store={Store}>
        <Counter/>
        <ColorPreview/>
      </Provider> */}

      {/* <Provider store={store}>
        <Counter1/>
      </Provider> */}

      <ZCounter/>
      <ZCounter2/>

      <ZColor/>
    </>
  )
}

export default App