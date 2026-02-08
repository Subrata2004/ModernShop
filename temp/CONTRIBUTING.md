# Contributing to ModernShop

Thank you for considering contributing to ModernShop! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser and OS information

### Suggesting Features

Feature requests are welcome! Please include:
- Clear description of the feature
- Use cases and benefits
- Mockups or examples if possible
- Technical considerations

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style
   - Add tests if applicable
   - Update documentation

4. **Test your changes**
   ```bash
   npm run test
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git commit -m "feat: add amazing feature"
   ```
   Follow [Conventional Commits](https://www.conventionalcommits.org/)

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**

## 📋 Code Style

### JavaScript/React
- Use functional components with hooks
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex logic
- Keep components small and focused

### CSS/Tailwind
- Use Tailwind utilities first
- Create custom classes for repeated patterns
- Follow mobile-first approach
- Maintain consistent spacing

### File Structure
```
src/
├── components/     # Reusable UI components
├── pages/          # Route components
├── hooks/          # Custom hooks
├── store/          # State management
├── data/           # Mock data
├── utils/          # Helper functions
├── styles/         # Global styles
└── test/           # Test files
```

## 🧪 Testing

- Write tests for new features
- Ensure existing tests pass
- Test on multiple browsers
- Check mobile responsiveness

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run tests with coverage
npm run test -- --coverage
```

## 🎨 Design Guidelines

### Colors
- Primary: #007BFF
- Secondary: #FFD700
- Accent: #0056b3

### Animations
- Use Framer Motion
- Keep animations subtle and smooth
- Target 60fps performance
- Duration: 0.3s default

### Typography
- Clear hierarchy
- Readable font sizes
- Proper line spacing
- Responsive sizing

### Spacing
- Use 8px grid system
- Consistent padding/margins
- Tailwind spacing utilities

## 📦 Adding Dependencies

Consider before adding:
- Is it necessary?
- Bundle size impact
- Maintenance status
- License compatibility
- Alternatives available

Install using:
```bash
npm install package-name
```

Update package.json and document usage.

## 🔍 Code Review Process

Pull requests will be reviewed for:
- Code quality and style
- Test coverage
- Performance impact
- Documentation updates
- Breaking changes

Reviews typically take 1-3 days.

## 🐛 Debugging Tips

### Common Issues

**Animations not working:**
- Check Framer Motion import
- Verify motion. prefix
- Check AnimatePresence usage

**Routing issues:**
- Verify React Router setup
- Check route paths
- Test navigation

**State not updating:**
- Check Zustand store
- Verify selectors
- Test localStorage

### Debug Tools
- React DevTools
- Redux DevTools (for Zustand)
- Browser console
- Network tab
- Lighthouse

## 📝 Documentation

When adding features:
- Update README.md
- Add JSDoc comments
- Update FEATURES.md
- Create examples
- Add to test suite

## 🚀 Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag
4. Deploy to production
5. Announce release

## 💬 Communication

- Be respectful and constructive
- Ask questions if unclear
- Provide context in discussions
- Help others learn

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

## 🎯 Current Priorities

High Priority:
- [ ] Performance optimizations
- [ ] Accessibility improvements
- [ ] Test coverage increase
- [ ] Documentation enhancements

Medium Priority:
- [ ] Dark mode support
- [ ] Additional product categories
- [ ] Advanced search features
- [ ] Wishlist functionality

Low Priority:
- [ ] Internationalization
- [ ] Social media integration
- [ ] Product reviews
- [ ] User profiles

## 📚 Resources

- [React Documentation](https://react.dev)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vitest Documentation](https://vitest.dev)

## ❓ Questions?

- Open an issue for discussion
- Join our community chat
- Email maintainers

Thank you for contributing! 🎉
