import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter className="px-4">
      <div>
        <a href="https://coreui.io" target="_blank" rel="noopener noreferrer">
          Cohortdev
        </a>
        <span className="ms-1">&copy; 2025</span>
      </div>
      <div className="ms-auto">
        <span className="me-1">Coztomized by</span>
        <a href="https://github/sadiqalkass" target="_blank" rel="noopener noreferrer">
          Sadiq Dayyub
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
