# Copilot Customization Guide

This guide explains how to use and extend your GitHub Copilot customizations in this Astro project.

## 📁 Project Structure

```
.github/
├── copilot-instructions.md       # Main instructions (always active)
├── instructions/                 # File-specific instructions
│   ├── astro-components.instructions.md
│   └── typescript-code.instructions.md
├── skills/                       # Custom workflows/tasks
│   ├── component-generator/
│   │   └── SKILL.md
│   └── api-setup/
│       └── SKILL.md
└── prompts/                      # Custom prompts (optional)

src/                             # Your Astro source files
├── components/
├── layouts/
├── pages/
├── utils/
└── types/
```

## 🚀 How to Use Your Customizations

### 1. **Main Instructions** (Always Active)
The [.github/copilot-instructions.md](.github/copilot-instructions.md) file contains project-wide guidelines that Copilot will apply globally.

**Why it works**: Copilot loads this automatically when the workspace opens.

### 2. **File-Specific Instructions** (Auto-Applied Based on File Type)
Instructions in `.github/instructions/` are applied when you edit matching files:

- **`astro-components.instructions.md`** → Applied to `.astro` files
- **`typescript-code.instructions.md`** → Applied to `.ts` and `.tsx` files

**Why it works**: The `applyTo` pattern in the frontmatter tells Copilot which files trigger the instruction.

### 3. **Skills** (On-Demand)
Skills appear as slash commands or can be invoked by asking:

- Type `/` in the Copilot chat to see available skills
- Or ask directly: "Use the component generator to create a Button component"

**Available skills**:
- `component-generator` - Generate new Astro components
- `api-setup` - Set up API integrations

## ✅ Troubleshooting: Why Instructions Aren't Being Used

If Copilot isn't applying your instructions, check:

1. **File location**: Is the file in the correct `.github/` directory?
2. **Frontmatter syntax**: Check for YAML syntax errors between `---` markers
3. **File format**: Use `.instructions.md` for file-scoped instructions
4. **applyTo pattern**: Verify the glob pattern matches your files
   - `**/*.astro` matches all `.astro` files
   - `src/**/*.ts` matches TypeScript files in src/
5. **Description field**: The instruction's `description` must clearly describe when to use it

## 📝 How to Add Your Own Instructions

### Example: Create a Testing Instruction

1. Create a new file: `.github/instructions/testing.instructions.md`
2. Add frontmatter and content:

```markdown
---
name: testing-guidelines
description: "Use when: writing tests or test files, need guidance on testing patterns and best practices"
applyTo: "**/*.test.ts,**/*.spec.ts"
---

# Testing Guidelines

Write your testing guidelines here...
```

3. Save and Copilot will automatically load it!

## 🎯 How to Add Your Own Skills

### Example: Create a Style Setup Skill

1. Create the directory: `.github/skills/style-setup/`
2. Create file: `.github/skills/style-setup/SKILL.md`
3. Add frontmatter and content:

```markdown
---
name: style-setup
description: "Use when: setting up CSS, Tailwind, or styling utilities, creating stylesheets"
---

# Style Setup Skill

Your custom workflow guide here...
```

4. Copilot will automatically discover it!

## 🔑 Key Principles

| Type | When It's Used | Auto-Apply |
|------|---|---|
| **copilot-instructions.md** | Always | ✓ Yes |
| **file-scoped instructions** | When you edit matching files | ✓ Yes (via `applyTo`) |
| **Skills** | When you explicitly ask or use slash commands | Manual invoke |

## 💡 Best Practices

1. **Clear descriptions**: Use "Use when: ..." pattern in descriptions
2. **Specific applyTo patterns**: Avoid `**` alone (includes everything)
3. **Keep it DRY**: Don't repeat guidance in multiple files
4. **Test your patterns**: Create test files to verify `applyTo` works
5. **Escape colons in YAML**: Quote descriptions with colons: `description: "Use when: doing something: with colons"`

## 🔗 Resources

- [Copilot Customization Reference](https://docs.github.com/en/copilot/customizing-copilot)
- [YAML Syntax Guide](https://yaml.org/)
- [Glob Pattern Guide](https://github.com/isaacs/node-glob)

---

**Next Steps**: 
- [ ] Review [copilot-instructions.md](.github/copilot-instructions.md) and customize for your needs
- [ ] Create additional `.instructions.md` files as needed
- [ ] Create more skills for your specific workflows
- [ ] Test by asking Copilot questions about your code
