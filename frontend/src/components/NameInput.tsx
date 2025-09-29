import React from 'react'

type InputProps = {
    input: string
    setInput: (e: string) => void
    handleSubmit: () => void
}

const NameInput: React.FC<InputProps> = ({input, setInput, handleSubmit}) => {
  return (
    <div className="flex flex-col items-center space-y-4">
      <input
        type="text"
        placeholder="Name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="px-6 py-3 text-lg border-2 border-border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 min-w-[280px]"
      />
      <button 
        className="px-8 py-3 bg-primary text-primary-foreground rounded-xl shadow-lg hover:bg-primary/90 active:bg-primary/80 transition-all duration-200 font-semibold text-lg min-w-[280px]" 
        onClick={handleSubmit}
      >
        Create
      </button>
    </div>
  )
}

export default NameInput