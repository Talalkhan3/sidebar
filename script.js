class SidebarController {
    constructor() {
        this.sidebar = document.getElementById("sidebar")
        this.sidebarToggle = document.getElementById("sidebarToggle")
        this.mainContent = document.querySelector(".main-content")
        this.overlay = document.getElementById("overlay")
        this.isCollapsed = false
        this.isMobile = window.innerWidth <= 768

        this.init()
    }

    init() {
        if (this.isMobile) {
            this.sidebar.classList.add("collapsed")
            this.isCollapsed = true
        }

        this.sidebarToggle.addEventListener("click", () => this.toggleSidebar())
        this.overlay.addEventListener("click", () => this.closeSidebar())

        window.addEventListener("resize", () => this.handleResize())

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !this.isCollapsed && this.isMobile) {
                this.closeSidebar()
            }
        })

        this.sidebar.addEventListener("touchmove", (e) => {
            if (this.isMobile && !this.isCollapsed) {
                e.stopPropagation()
            }
        })
    }

    toggleSidebar() {
        if (this.isCollapsed) {
            this.openSidebar()
        } else {
            this.closeSidebar()
        }
    }

    openSidebar() {
        this.sidebar.classList.remove("collapsed")
        this.sidebarToggle.classList.add("active")
        this.isCollapsed = false

        if (this.isMobile) {
            this.overlay.classList.add("active")
            document.body.style.overflow = "hidden"
        } else {
            this.mainContent.classList.remove("expanded")
        }


        this.sidebar.style.animation = "slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)"


        this.announceToScreenReader("Sidebar opened")
    }

    closeSidebar() {
        this.sidebar.classList.add("collapsed")
        this.sidebarToggle.classList.remove("active")
        this.isCollapsed = true

        if (this.isMobile) {
            this.overlay.classList.remove("active")
            document.body.style.overflow = ""
        } else {
            this.mainContent.classList.add("expanded")
        }


        this.sidebar.style.animation = "slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1)"

        this.announceToScreenReader("Sidebar closed")
    }

    handleResize() {
        const wasMobile = this.isMobile
        this.isMobile = window.innerWidth <= 768


        if (!wasMobile && this.isMobile) {
            this.closeSidebar()
        }


        if (wasMobile && !this.isMobile) {
            this.overlay.classList.remove("active")
            document.body.style.overflow = ""


            if (this.isCollapsed) {
                this.openSidebar()
            }
        }
    }

    announceToScreenReader(message) {
        const announcement = document.createElement("div")
        announcement.setAttribute("aria-live", "polite")
        announcement.setAttribute("aria-atomic", "true")
        announcement.className = "sr-only"
        announcement.textContent = message

        document.body.appendChild(announcement)

        setTimeout(() => {
            document.body.removeChild(announcement)
        }, 1000)
    }
}

// CSS animations
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
        }
        to {
            transform: translateX(-100%);
        }
    }

    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`
document.head.appendChild(style)


document.addEventListener("DOMContentLoaded", () => {
    new SidebarController()
})

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute("href"))
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            })
        }
    })
})
