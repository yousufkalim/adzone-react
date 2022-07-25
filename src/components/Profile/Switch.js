import React, { Component } from 'react'
import Switch from "react-switch";
export default class Swtich extends Component {
    constructor() {
        super();
        this.state = { checked: false };
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(checked) {
        this.setState({ checked });
    }
    render() {
        return (
            <label>

                <Switch onChange={this.handleChange} checked={this.state.checked}
                    onColor="#E60965"
                    onHandleColor="white"
                    handleDiameter={16}
                    uncheckedIcon={false}
                    checkedIcon={false}

                    height={20}
                    width={40} />
            </label>
        )
    }
}
