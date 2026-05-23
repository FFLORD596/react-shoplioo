// ============================================================
// IMPORTS
// ============================================================
import { PaletteIcon } from "lucide-react"
import { THEMES } from "../constants"
import { useThemeStore } from "../store/useThemeStore"

// ============================================================
// FUNCTION THAT CHANGES THE THEME OF THE WEBSITE FOR EVERY 
// CLICK IT.
//
// USES ZUSTAND FOR GLOBAL STATE.
//
// TAKES THE THEME FROM INDEX.JS MAPS THROUGH IT TO GIVE A 
// NEW BUTTON THAT CHANGES BG AND TEXT COLOUR ACCORDING TO 
// THE THEME.
// ============================================================
function ThemeSelector() {
    const {theme,setTheme} = useThemeStore()
    console.log(theme)
     return (
        <div className="dropdown dropdown-end">
            {/*DROPDOWN TRIGGER*/}

            <button tabIndex={0} className="btn btn-ghost btn-circle">
                <PaletteIcon className="size-5"/>
            </button>

            <div tabIndex={0} className="dropdown-content absolute right-0 mt-2 p-1 shadow-2xl bg-base-200 backdrop-blur-lg 
            rounded-2xl w-56 border border-base-content/10 z-[60]"> 

                {THEMES.map(themeOption =>  (
                    <button
                    key={themeOption.name}
                    className={`
                        w-full px-4 py-4 rounded-xl flex items-center gap-3 transition-colors 
                        ${
                            theme === themeOption.name 
                            ? "bg-primary/10 text-primary" 
                            : "hover:bg-base-content/5" 
                          }
                        `}
                        onClick = {() => setTheme(themeOption.name)}
                    >
                        <PaletteIcon className="size-4"/>
                        <span className="text-sm font-medium ">{themeOption.label}</span>

                            {/*THEME PREVIEW COLORS*/}
                            <div className="ml-auto flex gap-1">
                                {themeOption.colors.map((color, i) => (
                                <span key={i} className="size-2 rounded-full" style={{ backgroundColor: color }} />
                                 ))}
                            </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ThemeSelector